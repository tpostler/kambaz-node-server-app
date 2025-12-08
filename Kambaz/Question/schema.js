import mongoose from "mongoose";

const questionSchema = new mongoose.Schema({
  _id: String,
  title: String,
  type: String,
  points: Number,
  question: String,
  answers: [
    {
      _id: String,
      answer: String,
      correct: Boolean,
    },
  ],
});
export default questionSchema;
