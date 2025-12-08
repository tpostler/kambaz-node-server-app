import QuizDao from "./dao.js";

export default function QuizRoutes(app, db) {
  const dao = QuizDao(db);

  const findQuizzesForCourse = async (req, res) => {
    const { courseId } = req.params;
    const quizzes = await dao.findQuizzesForCourse(courseId);
    res.json(quizzes);
  };

  const findQuiz = async (req, res) => {
    const { quizId } = req.params;
    const quiz = await dao.findQuiz(quizId);
    if(!quiz) {
        return res.sendStatus(404);
    }
    res.json(quiz);
  };

  const createQuiz = async (req, res) => {
    const { courseId } = req.params;
    const quiz = {
      ...req.body,
      course: courseId,
    };
   const newQuiz = await dao.createQuiz(courseId, quiz);
   res.send(newQuiz);
  };

  const updateQuiz = async (req, res) => {
    try {
    const { courseId, quizId } = req.params;
    const quizUpdates = req.body;
    const status = await dao.updateQuiz(courseId, quizId, quizUpdates);
    res.send(status);
    }
    catch (e) {
      console.error("error updating quiz: ", e);
      res.status(500).send(e.message);
    }
    /*
    const { courseId, quizId } = req.params;
    const quizUpdates = req.body;
    const updatedQuiz = await dao.updateQuiz(courseId, quizId, quizUpdates);
    res.send(updatedQuiz);
    */
  };

  const deleteQuiz = async (req, res) => {
    const { quizId } = req.params;
    const status = await dao.deleteQuiz(quizId);
    res.send(status);
  };

  const publishQuiz = async (req, res) => {
    const { courseId, quizId } = req.params;
    const quizPublish = req.body;

    const quizz = await dao.updateQuiz(courseId, quizId, quizPublish);
    res.json(quizz);
  };
  
  app.get("/api/courses/:courseId/quizzes", findQuizzesForCourse);
  app.post("/api/courses/:courseId/quizzes", createQuiz);
  app.get("/api/courses/:courseId/quizzes/:quizId", findQuiz);
  app.put("/api/courses/:courseId/quizzes/:quizId", updateQuiz);

  app.put("/api/courses/:courseId/quizzes/:quizId/publish", publishQuiz);

  app.delete("/api/courses/:courseId/quizzes/:quizId", deleteQuiz);
}