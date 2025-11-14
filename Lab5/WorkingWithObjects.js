const assignment = {
  id: 1,
  title: "NodeJS Assignment",
  description: "Create a NodeJS server with ExpressJS",
  due: "2021-10-10",
  completed: false,
  score: 0,
};

const module = {
  id: "1",
  name: "Test Module",
  description: "Test Module Description",
  course: "Test Course",
};

export default function WorkingWithObjects(app) {
  // Assignment
  const getAssignment = (req, res) => {
    res.json(assignment);
  };

  const getAssignmentTitle = (req, res) => {
    res.json(assignment.title);
  };

  const setAssignmentTitle = (req, res) => {
    const { newTitle } = req.params;
    assignment.title = newTitle;
    res.json(assignment);
  };

  const setAssignmentScore = (req, res) => {
    const { newScore } = req.params;
    assignment.score = newScore;
    res.json(assignment);
  };

  const setAssignmentCompletion = (req, res) => {
    const { toggleCompleted } = req.params;
    assignment.completed = toggleCompleted;
    res.json(assignment);
  };

  // Module
  const getModule = (req, res) => {
    res.json(module);
  };

  const getModuleName = (req, res) => {
    res.json(module.name);
  };

  const setModuleName = (req, res) => {
    const { newName } = req.params;
    module.name = newName;
    res.json(module);
  }

  // Assignment
  app.get("/lab5/assignment/completed/:toggleCompleted", setAssignmentCompletion);
  app.get("/lab5/assignment/title/:newTitle", setAssignmentTitle);
  app.get("/lab5/assignment/score/:newScore", setAssignmentScore);
  app.get("/lab5/assignment/title", getAssignmentTitle);
  app.get("/lab5/assignment", getAssignment);

  // Module
  app.get("/lab5/module", getModule);
  app.get("/lab5/module/name", getModuleName);
  app.get("/lab5/module/name/:newName", setModuleName);
}
