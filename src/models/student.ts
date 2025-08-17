import mongoose, { Schema, Document } from 'mongoose';

interface IStudent extends Document {
	name: string;
	age: number;
	marks: number;
}

const StudentSchema: Schema = new Schema({
	name: { type: String, required: true },
	age: { type: Number, required: true },
	marks: { type: Number, required: true }
});

const Student = mongoose.model<IStudent>('Student', StudentSchema);

export default Student;
