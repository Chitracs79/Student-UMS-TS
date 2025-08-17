import express from 'express';
import { userController } from '../controllers/userController';

const router = express.Router();

router.get('/students', userController.viewStudents);

export { router as userRoutes };