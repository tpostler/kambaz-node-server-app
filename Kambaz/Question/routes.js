import QuestionDao from "./dao.js";

export default function QuestionRoutes(app, db) {
  const dao = QuestionDao(db);

  const findQuestionsForQuiz = async (req, res) => {
    const { quizId } = req.params;
    const questions = await dao.findQuestionsForQuiz(quizId);
    res.json(questions);
  };

  const createQuestionForQuiz = async (req, res) => {
    const { quizId } = req.params;
    const question = {
      ...req.body,
    };
    const newQuestion = await dao.createQuestion(quizId, question);
    res.send(newQuestion);
  };

  const deleteQuestion = async (req, res) => {
    const { quizId, questionId } = req.params;
    const status = await dao.deleteQuestion(quizId, questionId);
    res.send(status);
  };

  const updateQuestion =  async (req, res) => {
    const { quizId, questionId } = req.params;
    const questionUpdates = req.body;
    const status = await dao.updateQuestion(quizId, questionId, questionUpdates);
    res.send(status);
  };

  // TODO: this all need to be reviewed...
  app.put("/api/courses/:courseId/quizzes/:quizId/questions/:questionId", updateQuestion);
  app.delete("/api/courses/:courseId/quizzes/:quizId/questions/:questionId", deleteQuestion);
  app.post("/api/courses/:courseId/quizzes/:quizId/questions", createQuestionForQuiz);
  app.get("/api/courses/:courseId/quizzes/:quizId/questions", findQuestionsForQuiz);
}
