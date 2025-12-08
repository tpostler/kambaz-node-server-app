import mongoose from "mongoose";
import schema from "./schema.js";
const model = mongoose.model("quizzesmodel", schema, "quizzes");
export default model;