import mongoose from "mongoose";
import questionSchema from "../Question/schema.js";

const quizSchema = new mongoose.Schema(
  {
    _id: String,
    course: String,
    name: String,
    published: Boolean,
    instructions: String,
    type: String,
    points: Number,
    group: String,
    timeLimitSet: Boolean,
    timeLimit: Number,
    allowMultipleAttempts: Boolean,
    numAttempts: Number,
    shuffleAnswers: Boolean,
    requireAccessCode: Boolean,
    accessCode: String,
    requireWebCam: Boolean,
    oneQuestionAtTime: Boolean,
    lockQuestionAfterAnswer: Boolean,
    showCorrectAnswer: Boolean,
    timeToShowCAnswer: Number,
    dueDate: Date,
    availableFromDate: Date,
    availableToDate: Date,
    questions: [ questionSchema ],
  }
);
export default quizSchema;