import { v4 as uuidv4 } from "uuid";
import model from "./model.js";

export default function QuizzesDao(db) {

  async function findQuizzesForCourse(courseId) {
    return model.find({ course: courseId });
  }

  function findQuiz(quizId) {
    return model.findById(quizId);
  }

  // this might not need to be async...
  async function createQuiz(courseId, quiz) {
    const newQuiz = { 
      ...quiz, 
      _id: uuidv4(),
      course: courseId,
      published: false
    };

    return await model.create(newQuiz);
  }

  function deleteQuiz(quizId) {
    return model.deleteOne({ _id: quizId });
  }

  async function updateQuiz(courseId, quizId, quizUpdates) {
    // i need to not change questions becuase the deleting on the question
    // is handled by question dao so update quiz might use stale data
    const { questions, _id, ...restQuiz } = quizUpdates;
    return model.updateOne(
      { _id: quizId, course: courseId }, 
      { $set: restQuiz }
    );

  }

  return {
    findQuizzesForCourse,
    findQuiz,
    createQuiz,
    deleteQuiz,
    updateQuiz,
  };
}
