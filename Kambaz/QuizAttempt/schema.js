import mongoose from "mongoose";

const quizAttemptsSchema = new mongoose.Schema({
  _id: String,
  courseId: String,
  quizId: String,
  studentId: String,
  attemptNumber: Number,
  score: Number,
  answers: [
    {
      questionId: String, // question that its connected
      answerId: String, // answer id (linked question answers), so will be able to access answer and if its right
      correct: Boolean, // wether or not the question was correct
    },
  ],
  dateSubmitted: Date,
}, { collection: "quizAttempts" });
export default quizAttemptsSchema;