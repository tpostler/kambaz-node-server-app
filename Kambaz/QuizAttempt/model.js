import mongoose from "mongoose";
import schema from "./schema.js";
const model = mongoose.model("quizattemptsmodel", schema, "quizAttempts");
export default model;