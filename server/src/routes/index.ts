import { Router } from 'express';
import healthRoutes from './health.js';
import employeesRoutes from './employees.js';
import dashboardRoutes from './dashboard.js';

const router = Router();

router.use('/health', healthRoutes);
router.use('/employees', employeesRoutes);
router.use('/dashboard', dashboardRoutes);

export default router;
