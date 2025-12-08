import { v4 as uuidv4 } from "uuid";
import model from "./model.js";

export default function AssignmentsDao() {

 async function findAssignmentsForCourse(courseId) {
   //const { assignments } = db;
   //return assignments.filter((assignment) => assignment.course === courseId);
   const assignments = await model.find({course: courseId});
   return assignments;
 }

async function createAssignment(courseId, assignment) { // maybe this needs to be async?
  
  const newAssignment = { ...assignment, _id: uuidv4(), course: courseId};
  //db.assignments = [...db.assignments, newAssignment];  
  //return newAssignment;
  return await model.create(newAssignment); // I'm not sure if the await goes here if its async
}

async function deleteAssignment(assignmentId) { // i don't think this needs to be async, also might need courseId
  //const { assignments } = db;
  //db.assignments = assignments.filter((assignment) => assignment._id !== assignmentId);
  return await model.deleteOne({_id: assignmentId});
}

async function updateAssignment(assignmentId, assignmentUpdates) {
  //const { assignments } = db;
  //const assignment = assignments.find((assignment) => assignment._id === assignmentId);
  // Object.assign(assignment, assignmentUpdates);
  model.updateOne({_id: assignmentId}, {$set: assignmentUpdates});
  return assignment;
}


 return {
   findAssignmentsForCourse,
   createAssignment,
   deleteAssignment,
   updateAssignment,
 };
}