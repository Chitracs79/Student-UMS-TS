"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.adminRoutes = void 0;
const express_1 = __importDefault(require("express"));
const adminController_1 = require("../controllers/adminController");
const router = express_1.default.Router();
exports.adminRoutes = router;
router.get('/students', adminController_1.adminController.listStudents);
router.get('/students/new', adminController_1.adminController.showAddForm);
router.post('/students', adminController_1.adminController.addStudent);
router.get('/students/edit/:id', adminController_1.adminController.showEditForm);
router.put('/students/:id', adminController_1.adminController.updateStudent);
router.delete('/students/:id', adminController_1.adminController.deleteStudent);
