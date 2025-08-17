import express from 'express';
import bodyParser from 'body-parser';
import methodOverride from 'method-override';
import mongoose from 'mongoose';
import dotenv from 'dotenv'
import session from 'express-session';
import { adminRoutes } from './routes/adminRoutes';
import { userRoutes } from './routes/userRoutes';
dotenv.config();



const app = express();
const PORT = 3000;

app.use(session({
    secret: 'your_secret_key',
    resave: false,
    saveUninitialized: false,
    cookie: { secure: false }
}));

const mongoURI = process.env.MONGO_URL;
(async function connectToDatabase() {
    try {
       await mongoose.connect(mongoURI);
       console.log('MongoDB Connected');
    } catch (err) {
       console.error('Error connecting to MongoDB: ' + err);
    }
 })();

app.set('view engine', 'ejs');
app.use(bodyParser.urlencoded({ extended: true }));
app.use(methodOverride('_method'));
app.use(express.static('public'));

app.use('/admin',adminRoutes);
app.use('/user',userRoutes);

app.listen(PORT,() => console.log(`Server Stated at port ${PORT}`));