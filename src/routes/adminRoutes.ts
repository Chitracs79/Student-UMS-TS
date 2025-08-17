import express from 'express';
import { adminController } from '../controllers/adminController';

const router = express.Router();

router.get('/students', adminController.listStudents);

router.get('/students/new', adminController.showAddForm);

router.post('/students', adminController.addStudent);

router.get('/students/edit/:id', adminController.showEditForm);

router.put('/students/:id', adminController.updateStudent);

router.delete('/students/:id', adminController.deleteStudent);

export { router as adminRoutes };
