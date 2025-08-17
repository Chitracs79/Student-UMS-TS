"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.adminController = void 0;
const student_1 = __importDefault(require("../models/student"));
exports.adminController = {
    async listStudents(req, res) {
        try {
            const students = await student_1.default.find();
            res.render('admin/listStudents', { students });
        }
        catch (err) {
            console.error(err);
            res.status(500).send('Server error');
        }
    },
    showAddForm(req, res) {
        res.render('admin/addStudent');
    },
    async addStudent(req, res) {
        const { name, age, grade } = req.body;
        try {
            const newStudent = new student_1.default({
                name,
                age,
                marks: Number(grade)
            });
            console.log(req.body);
            await newStudent.save();
            res.redirect('/admin/students');
        }
        catch (err) {
            console.error(err);
            res.status(500).send('Server error');
        }
    },
    async showEditForm(req, res) {
        try {
            const student = await student_1.default.findById(req.params.id);
            if (student) {
                res.render('admin/editStudent', { student });
            }
            else {
                res.status(404).send('Student not found');
            }
        }
        catch (err) {
            console.error(err);
            res.status(500).send('Server error');
        }
    },
    async updateStudent(req, res) {
        const { name, age, grade } = req.body;
        try {
            const student = await student_1.default.findById(req.params.id);
            if (!student) {
                return res.status(404).send('Student not found');
            }
            student.name = name;
            student.age = age;
            student.marks = Number(grade);
            await student.save();
            res.redirect('/admin/students');
        }
        catch (err) {
            console.error(err);
            res.status(500).send('Server error');
        }
    },
    async deleteStudent(req, res) {
        try {
            await student_1.default.findByIdAndDelete(req.params.id);
            res.redirect('/admin/students');
        }
        catch (err) {
            console.error(err);
            res.status(500).send('Server error');
        }
    }
};
