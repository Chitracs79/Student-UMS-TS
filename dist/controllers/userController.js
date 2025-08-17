"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.userController = void 0;
const student_1 = __importDefault(require("../models/student"));
exports.userController = {
    async viewStudents(req, res) {
        const students = await student_1.default.find();
        res.render('user/viewStudents', { students });
    },
};
