import { Request, Response } from 'express';
import Student from '../models/student';

export const userController = {
  async viewStudents(req: Request, res: Response) {
    const students = await Student.find();
    res.render('user/viewStudents', { students });
  },
};
