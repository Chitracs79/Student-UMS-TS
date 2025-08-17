import { Request, Response } from 'express';
import Student from '../models/student';

export const adminController = {
    async listStudents(req: Request, res: Response) {
        const { success, error } = req.query;
        try {
            const students = await Student.find();
            res.render('admin/listStudents', { students, success, error });
        } catch (err) {
            console.error(err);
            res.status(500).render('admin/listStudents', { students: [], error: 'Server error', success: null });
        }
    },

    showAddForm(req: Request, res: Response) {
        res.render('admin/addStudent', { error: null, formData: null });
    },

    async addStudent(req: Request, res: Response) {
        const { name, age, grade } = req.body;

        if (!name || !age || !grade || isNaN(age) || isNaN(grade)) {
            return res.status(400).render('admin/addStudent', {
                error: 'All fields must be valid and filled.',
                formData: { name, age, grade }
            });
        }

        try {
            const newStudent = new Student({
                name,
                age: Number(age),
                marks: Number(grade)
            });

            await newStudent.save();
            res.redirect('/admin/students?success=added');
        } catch (err) {
            console.error(err);
            res.status(500).render('admin/addStudent', {
                error: 'Something went wrong. Please try again.',
                formData: { name, age, grade }
            });
        }
    },

    async showEditForm(req: Request, res: Response) {
        try {
            const student = await Student.findById(req.params.id);
            if (student) {
                res.render('admin/editStudent', { student, error: null });
            } else {
                res.status(404).redirect('/admin/students?error=notfound');
            }
        } catch (err) {
            console.error(err);
            res.status(500).redirect('/admin/students?error=server');
        }
    },

    async updateStudent(req: Request, res: Response) {
        const { name, age, grade } = req.body;

        if (!name || !age || !grade || isNaN(age) || isNaN(grade)) {
            return res.status(400).redirect(`/admin/students/edit/${req.params.id}?error=invalid`);
        }

        try {
            const student = await Student.findById(req.params.id);
            if (!student) return res.status(404).redirect('/admin/students?error=notfound');

            student.name = name;
            student.age = Number(age);
            student.marks = Number(grade);

            await student.save();
            res.redirect('/admin/students?success=updated');
        } catch (err) {
            console.error(err);
            res.status(500).redirect(`/admin/students/edit/${req.params.id}?error=server`);
        }
    },

    async deleteStudent(req: Request, res: Response) {
        try {
            await Student.findByIdAndDelete(req.params.id);
            res.redirect('/admin/students?success=deleted');
        } catch (err) {
            console.error(err);
            res.status(500).redirect('/admin/students?error=server');
        }
    }
};
