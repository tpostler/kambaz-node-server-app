import mongoose from "mongoose";
const assignmentSchema = new mongoose.Schema(
  {
    _id: String,
    course: { type: String, ref: "CourseModel" },
    title: String,
    description: String,
    points: Number,
    dueDate: Date,
    availableFrom: Date,
    availableTo: Date,
  }
);
export default assignmentSchema;