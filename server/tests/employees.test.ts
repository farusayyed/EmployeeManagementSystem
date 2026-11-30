import { describe, it, expect, beforeEach } from 'vitest';
import request from 'supertest';
import { createApp } from '../src/app.js';
import { query } from '../src/config/database.js';

const app = createApp();

const sampleEmployee = {
  full_name: 'Test User',
  email: 'test.user@example.com',
  phone_number: '+1-555-9999',
  department: 'Engineering',
  designation: 'QA Engineer',
  salary: 70000,
  joining_date: '2024-06-01',
  status: 'Active',
};

beforeEach(async () => {
  await query('TRUNCATE TABLE employees RESTART IDENTITY CASCADE');
});

describe('Employee API', () => {
  describe('POST /api/employees', () => {
    it('creates an employee', async () => {
      const response = await request(app).post('/api/employees').send(sampleEmployee);

      expect(response.status).toBe(201);
      expect(response.body.success).toBe(true);
      expect(response.body.data.full_name).toBe(sampleEmployee.full_name);
      expect(response.body.data.email).toBe(sampleEmployee.email);
      expect(response.body.data.id).toBeDefined();
    });

    it('returns validation errors for missing fields', async () => {
      const response = await request(app).post('/api/employees').send({
        email: 'incomplete@example.com',
      });

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
      expect(response.body.message).toMatch(/required/i);
    });

    it('returns validation error for invalid email', async () => {
      const response = await request(app)
        .post('/api/employees')
        .send({ ...sampleEmployee, email: 'not-an-email' });

      expect(response.status).toBe(400);
      expect(response.body.message).toMatch(/email/i);
    });
  });

  describe('GET /api/employees', () => {
    it('lists employees', async () => {
      await request(app).post('/api/employees').send(sampleEmployee);
      await request(app)
        .post('/api/employees')
        .send({ ...sampleEmployee, email: 'second@example.com', full_name: 'Second User' });

      const response = await request(app).get('/api/employees');

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data).toHaveLength(2);
      expect(response.body.pagination.total).toBe(2);
    });

    it('filters employees by search and status', async () => {
      await request(app).post('/api/employees').send(sampleEmployee);
      await request(app)
        .post('/api/employees')
        .send({
          ...sampleEmployee,
          email: 'inactive@example.com',
          full_name: 'Inactive Person',
          status: 'Inactive',
        });

      const response = await request(app)
        .get('/api/employees')
        .query({ search: 'Test', status: 'Active' });

      expect(response.status).toBe(200);
      expect(response.body.data).toHaveLength(1);
      expect(response.body.data[0].full_name).toBe('Test User');
    });
  });

  describe('GET /api/employees/:id', () => {
    it('retrieves an employee by id', async () => {
      const created = await request(app).post('/api/employees').send(sampleEmployee);
      const id = created.body.data.id;

      const response = await request(app).get(`/api/employees/${id}`);

      expect(response.status).toBe(200);
      expect(response.body.data.email).toBe(sampleEmployee.email);
    });

    it('returns 404 for missing employee', async () => {
      const response = await request(app).get('/api/employees/9999');

      expect(response.status).toBe(404);
      expect(response.body.message).toMatch(/not found/i);
    });

    it('returns 400 for invalid id', async () => {
      const response = await request(app).get('/api/employees/abc');

      expect(response.status).toBe(400);
      expect(response.body.message).toMatch(/invalid/i);
    });
  });

  describe('PUT /api/employees/:id', () => {
    it('updates an employee', async () => {
      const created = await request(app).post('/api/employees').send(sampleEmployee);
      const id = created.body.data.id;

      const response = await request(app)
        .put(`/api/employees/${id}`)
        .send({ designation: 'Senior QA Engineer', salary: 78000 });

      expect(response.status).toBe(200);
      expect(response.body.data.designation).toBe('Senior QA Engineer');
      expect(Number(response.body.data.salary)).toBe(78000);
    });

    it('returns 404 when updating a missing employee', async () => {
      const response = await request(app)
        .put('/api/employees/9999')
        .send({ full_name: 'Ghost User' });

      expect(response.status).toBe(404);
    });
  });

  describe('DELETE /api/employees/:id', () => {
    it('deletes an employee', async () => {
      const created = await request(app).post('/api/employees').send(sampleEmployee);
      const id = created.body.data.id;

      const response = await request(app).delete(`/api/employees/${id}`);

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);

      const getResponse = await request(app).get(`/api/employees/${id}`);
      expect(getResponse.status).toBe(404);
    });

    it('returns 404 when deleting a missing employee', async () => {
      const response = await request(app).delete('/api/employees/9999');

      expect(response.status).toBe(404);
    });
  });

  describe('GET /api/dashboard/stats', () => {
    it('returns dashboard statistics', async () => {
      await request(app).post('/api/employees').send(sampleEmployee);
      await request(app)
        .post('/api/employees')
        .send({
          ...sampleEmployee,
          email: 'inactive@example.com',
          status: 'Inactive',
          department: 'Sales',
        });

      const response = await request(app).get('/api/dashboard/stats');

      expect(response.status).toBe(200);
      expect(response.body.data.totalEmployees).toBe(2);
      expect(response.body.data.activeEmployees).toBe(1);
      expect(response.body.data.inactiveEmployees).toBe(1);
      expect(response.body.data.departmentOverview.length).toBeGreaterThan(0);
      expect(response.body.data.recentEmployees.length).toBe(2);
    });
  });
});
