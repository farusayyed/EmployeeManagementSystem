import { pool } from '../src/config/database.js';

const employees = [
  {
    full_name: 'Aisha Rahman',
    email: 'aisha.rahman@example.com',
    phone_number: '+1-555-0101',
    department: 'Engineering',
    designation: 'Senior Software Engineer',
    salary: 98000,
    joining_date: '2021-03-15',
    status: 'Active',
  },
  {
    full_name: 'Benjamin Carter',
    email: 'benjamin.carter@example.com',
    phone_number: '+1-555-0102',
    department: 'Engineering',
    designation: 'Frontend Developer',
    salary: 82000,
    joining_date: '2022-07-01',
    status: 'Active',
  },
  {
    full_name: 'Chloe Nguyen',
    email: 'chloe.nguyen@example.com',
    phone_number: '+1-555-0103',
    department: 'Human Resources',
    designation: 'HR Manager',
    salary: 76000,
    joining_date: '2020-01-20',
    status: 'Active',
  },
  {
    full_name: 'Daniel Okonkwo',
    email: 'daniel.okonkwo@example.com',
    phone_number: '+1-555-0104',
    department: 'Finance',
    designation: 'Financial Analyst',
    salary: 71000,
    joining_date: '2021-11-08',
    status: 'Active',
  },
  {
    full_name: 'Elena Rossi',
    email: 'elena.rossi@example.com',
    phone_number: '+1-555-0105',
    department: 'Marketing',
    designation: 'Marketing Specialist',
    salary: 68000,
    joining_date: '2023-02-14',
    status: 'Active',
  },
  {
    full_name: 'Farah Al-Hassan',
    email: 'farah.alhassan@example.com',
    phone_number: '+1-555-0106',
    department: 'Engineering',
    designation: 'DevOps Engineer',
    salary: 91000,
    joining_date: '2022-05-30',
    status: 'Active',
  },
  {
    full_name: 'Gabriel Silva',
    email: 'gabriel.silva@example.com',
    phone_number: '+1-555-0107',
    department: 'Sales',
    designation: 'Account Executive',
    salary: 65000,
    joining_date: '2019-09-12',
    status: 'Inactive',
  },
  {
    full_name: 'Hannah Berg',
    email: 'hannah.berg@example.com',
    phone_number: '+1-555-0108',
    department: 'Customer Support',
    designation: 'Support Lead',
    salary: 62000,
    joining_date: '2020-06-22',
    status: 'Active',
  },
  {
    full_name: 'Ivan Petrov',
    email: 'ivan.petrov@example.com',
    phone_number: '+1-555-0109',
    department: 'Finance',
    designation: 'Accountant',
    salary: 59000,
    joining_date: '2023-08-01',
    status: 'Active',
  },
  {
    full_name: 'Julia Kim',
    email: 'julia.kim@example.com',
    phone_number: '+1-555-0110',
    department: 'Marketing',
    designation: 'Content Strategist',
    salary: 64000,
    joining_date: '2021-12-03',
    status: 'Inactive',
  },
  {
    full_name: 'Kevin Osei',
    email: 'kevin.osei@example.com',
    phone_number: '+1-555-0111',
    department: 'Sales',
    designation: 'Sales Manager',
    salary: 88000,
    joining_date: '2018-04-16',
    status: 'Active',
  },
  {
    full_name: 'Lina Andersson',
    email: 'lina.andersson@example.com',
    phone_number: '+1-555-0112',
    department: 'Human Resources',
    designation: 'Recruiter',
    salary: 57000,
    joining_date: '2024-01-10',
    status: 'Active',
  },
];

async function seed(): Promise<void> {
  const client = await pool.connect();

  try {
    await client.query('BEGIN');

    for (const emp of employees) {
      await client.query(
        `INSERT INTO employees
          (full_name, email, phone_number, department, designation, salary, joining_date, status)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
         ON CONFLICT (email) DO NOTHING`,
        [
          emp.full_name,
          emp.email,
          emp.phone_number,
          emp.department,
          emp.designation,
          emp.salary,
          emp.joining_date,
          emp.status,
        ]
      );
    }

    await client.query('COMMIT');
    console.log(`Seed completed. Upserted ${employees.length} sample employees.`);
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
    await pool.end();
  }
}

seed().catch((error) => {
  console.error('Seed failed:', error);
  process.exit(1);
});
