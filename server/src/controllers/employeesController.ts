import type { Request, Response, NextFunction } from 'express';
import * as employeesService from '../services/employeesService.js';
import {
  validateCreateEmployee,
  validateUpdateEmployee,
  parseId,
} from '../validators/employeeValidators.js';
import type { EmploymentStatus } from '../types/employee.js';

export async function listEmployees(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const search = typeof req.query.search === 'string' ? req.query.search.trim() : undefined;
    const department =
      typeof req.query.department === 'string' ? req.query.department.trim() : undefined;
    const status =
      typeof req.query.status === 'string'
        ? (req.query.status as EmploymentStatus)
        : undefined;
    const page = req.query.page ? Number(req.query.page) : 1;
    const limit = req.query.limit ? Number(req.query.limit) : 10;

    const result = await employeesService.getEmployees({
      search,
      department,
      status,
      page,
      limit,
    });

    res.status(200).json({
      success: true,
      message: 'Employees retrieved successfully',
      ...result,
    });
  } catch (error) {
    next(error);
  }
}

export async function getEmployee(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const id = parseId(req.params.id);
    const employee = await employeesService.getEmployeeById(id);

    res.status(200).json({
      success: true,
      message: 'Employee retrieved successfully',
      data: employee,
    });
  } catch (error) {
    next(error);
  }
}

export async function createEmployee(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const input = validateCreateEmployee(req.body);
    const employee = await employeesService.createEmployee(input);

    res.status(201).json({
      success: true,
      message: 'Employee created successfully',
      data: employee,
    });
  } catch (error) {
    next(error);
  }
}

export async function updateEmployee(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const id = parseId(req.params.id);
    const input = validateUpdateEmployee(req.body);
    const employee = await employeesService.updateEmployee(id, input);

    res.status(200).json({
      success: true,
      message: 'Employee updated successfully',
      data: employee,
    });
  } catch (error) {
    next(error);
  }
}

export async function deleteEmployee(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const id = parseId(req.params.id);
    await employeesService.deleteEmployee(id);

    res.status(200).json({
      success: true,
      message: 'Employee deleted successfully',
    });
  } catch (error) {
    next(error);
  }
}
