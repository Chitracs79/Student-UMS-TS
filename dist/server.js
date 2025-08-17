"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const body_parser_1 = __importDefault(require("body-parser"));
const method_override_1 = __importDefault(require("method-override"));
const mongoose_1 = __importDefault(require("mongoose"));
const dotenv_1 = __importDefault(require("dotenv"));
const express_session_1 = __importDefault(require("express-session"));
const adminRoutes_1 = require("./routes/adminRoutes");
const userRoutes_1 = require("./routes/userRoutes");
dotenv_1.default.config();
const app = (0, express_1.default)();
const PORT = 4012;
app.use((0, express_session_1.default)({
    secret: 'your_secret_key',
    resave: false,
    saveUninitialized: false,
    cookie: { secure: false }
}));
const mongoURI = process.env.MONGO_URL;
(async function connectToDatabase() {
    try {
        await mongoose_1.default.connect(mongoURI);
        console.log('MongoDB Connected');
    }
    catch (err) {
        console.error('Error connecting to MongoDB: ' + err);
    }
})();
app.set('view engine', 'ejs');
app.use(body_parser_1.default.urlencoded({ extended: true }));
app.use((0, method_override_1.default)('_method'));
app.use(express_1.default.static('public'));
app.use('/admin', adminRoutes_1.adminRoutes);
app.use('/user', userRoutes_1.userRoutes);
app.listen(PORT, () => console.log(`Server Stated at port ${PORT}`));
