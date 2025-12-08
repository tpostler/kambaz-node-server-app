import mongoose from "mongoose";
import schema from "./schema.js";
const model = mongoose.model("assignmentmodel", schema, "assignments");
export default model;