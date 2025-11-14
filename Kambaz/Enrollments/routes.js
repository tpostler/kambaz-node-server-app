import EnrollmentsDao from "./dao.js";

export default function EnrollmentsRoutes(app, db) {
  const dao = EnrollmentsDao(db);

  const enrollUserInCourse = (req, res) => {
    const { courseId } = req.params;
    const currentUser = req.session.currentUser;
    if (!currentUser) {
      return res.sendStatus(401);
    }
    const enrollment = dao.enrollUserInCourse(currentUser._id, courseId);
    res.send(enrollment);
  };

  const unenrollUserFromCourse = (req, res) => {
    const { courseId } = req.params;
    const currentUser = req.session.currentUser;
    if (!currentUser) return res.sendStatus(401);

    const status = dao.unenrollUserFromCourse(currentUser._id, courseId);
    res.send(status);
  };
  const findUserEnrollments = (req, res) => {
    const currentUser = req.session.currentUser;
    if (!currentUser) return res.sendStatus(401);

    const enrollments = dao.findEnrollmentsForUser(currentUser._id);
    res.send(enrollments);
  };

  app.get("/api/users/current/enrollments", findUserEnrollments);
  app.post("/api/users/current/courses/:courseId/enroll", enrollUserInCourse);
  app.delete( "/api/users/current/courses/:courseId/enroll", unenrollUserFromCourse);
}
