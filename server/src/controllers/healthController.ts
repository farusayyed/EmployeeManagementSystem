import type { Request, Response } from 'express';
import { query } from '../config/database.js';

export async function getHealth(_req: Request, res: Response): Promise<void> {
  let database: 'connected' | 'disconnected' = 'disconnected';

  try {
    await query('SELECT 1');
    database = 'connected';
  } catch {
    database = 'disconnected';
  }

  const isHealthy = database === 'connected';

  res.status(isHealthy ? 200 : 503).json({
    success: isHealthy,
    message: isHealthy ? 'API is healthy' : 'API is degraded',
    data: {
      status: isHealthy ? 'ok' : 'degraded',
      database,
      timestamp: new Date().toISOString(),
    },
  });
}
