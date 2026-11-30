import type { Request, Response, NextFunction } from 'express';
import * as dashboardService from '../services/dashboardService.js';

export async function getStats(
  _req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const stats = await dashboardService.getDashboardStats();

    res.status(200).json({
      success: true,
      message: 'Dashboard stats retrieved successfully',
      data: stats,
    });
  } catch (error) {
    next(error);
  }
}
