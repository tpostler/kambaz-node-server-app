import QuizAttemptDao from "./dao.js";

export default function quizAttemptRoute(app, db) {
    const dao = QuizAttemptDao(db);

    const findAttemptsByQuizStudent = async (req, res) => {
        const { quizId } = req.params;
        const currentUser = req.session.currentUser;

        const studentId = currentUser._id;

        const attempts = await dao.findAttemptsByQuizAndStudent(quizId, studentId);
        res.json(attempts);
    };

    const findAttempt = async (req, res) => {
        const { attemptId } = req.params;
        const attempt = await dao.findQuizAttempt(attemptId);
        res.json(attempt);
    };

    const createAttempt = async (req, res) => {
        const { courseId, quizId }  = req.params;
        const currentUser = req.session.currentUser;
        const studentId = currentUser._id;
        const { answers } = req.body;
        
        const newAttempt = await dao.createQuizAttempt(courseId, quizId, studentId, answers);
        res.send(newAttempt);
    };

    app.get("/api/courses/:courseId/quizzes/:quizId/attempts/me", findAttemptsByQuizStudent);
    app.get("/api/courses/:courseId/quizzes/:quizId/attempts/:attemptId", findAttempt);
    app.post("/api/courses/:courseId/quizzes/:quizId/attempts", createAttempt);
}