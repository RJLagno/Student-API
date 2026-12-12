const express = require("express");

const app = express();
app.use(express.json());

const students = [
  { id: 1, name: "Ana", course: "BSIT" },
  { id: 2, name: "Mark", course: "BSIT" }
];

app.get("/", (req, res) => {
  res.send("My API is successfully deployed using CI/CD!");
});

app.get("/api/students", (req, res) => {
  res.json(students);
});

app.get("/api/students/:id", (req, res) => {
  const student = students.find(item => item.id === Number(req.params.id));

  if (!student) {
    return res.status(404).json({ message: "Student not found" });
  }

  res.json(student);
});

const PORT = process.env.PORT || 3000;

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`API is running on port ${PORT}`);
  });
}

module.exports = app;
