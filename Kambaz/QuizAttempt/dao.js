import { v4 as uuidv4 } from "uuid";
import model from "./model.js";
import QuizModel from "../Quiz/model.js";

export default function QuizAttemptDao(db) {
  async function findAttemptsByQuizAndStudent(quizId, studentId) {
    return model.find({ quizId: quizId, studentId: studentId });
  }

  async function findQuizAttempt(attemptId) {
    return model.findById(attemptId);
  }
  /* Helper functions :) */
  const getMaxAttempts = (quiz) => {
    // only 1 attempt
    if (!quiz.allowMultipleAttempts) {
      return 1;
    }
    if (!quiz.numAttempts || quiz.numAttempts < 1) {
        return 1;
    }

    // otherwise send back the max number of attemps
    return quiz.numAttempts;
  };

  // fix this
  const scoreQuestions = (quiz, submittedAnswers) => {
    // use map so can use as a like a lookup table
    const questionLookupId = new Map();
    quiz.questions.forEach((q) => {
      questionLookupId.set(q._id.toString(), q);
    });

    let totalScore = 0;

    const scoredQuestions = submittedAnswers.map((ans) => {
      const questionId = ans.questionId;
      const answerId = ans.answerId;

      const question = questionLookupId.get(questionId);

      if (!question) {
        // Question not found on this quiz → treat as incorrect
        return {
          questionId,
          answerId,
          correct: false,
        };
      }

      const correctOption = question.answers.find((a) => a.correct === true);
      const isCorrect =
        correctOption && correctOption._id.toString() === answerId;

      if (isCorrect) {
        const points = question.points || 0;
        totalScore += points;
      }

      return {
        questionId,
        answerId,
        correct: isCorrect,
      };
    });

    return { scoredQuestions, totalScore };
  };

  // create a quiz attempt
  // fix
  async function createQuizAttempt(courseId, quizId, studentId, answers) {
    // get the quiz
    const quiz = await QuizModel.findById(quizId);
    if (!quiz) {
      throw new Error("quiz not found");
    }

    // get num of attempts
    const maxAttempts = getMaxAttempts(quiz);

    const attempts = await model.countDocuments({ quizId, studentId });

    if (attempts >= maxAttempts) {
      throw new Error("no more attempts allowed");
    }

    // grade quiz
    const { scoredQuestions, totalScore } = scoreQuestions(quiz, answers);

    // create the new attempt
    const newAttempt = {
      _id: uuidv4(),
      courseId: courseId,
      quizId: quizId,
      studentId: studentId,
      attemptNumber: attempts + 1,
      score: totalScore,
      answers: scoredQuestions,
      dateSubmitted: new Date(), // this might have to change
    };

    return await model.create(newAttempt);
  }
  /**
   * in case I wanted to see all of the student attempts
   * findAttemptsByCourseAndStdent(courseId, studentId)
   */

  return {
    findAttemptsByQuizAndStudent,
    findQuizAttempt,
    createQuizAttempt,
  };
}
