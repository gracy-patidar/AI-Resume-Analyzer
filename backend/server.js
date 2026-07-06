const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

// ✅ FIXED CORS (no error)
app.use(cors({
  origin: "*"
}));

// middleware
app.use(express.json());

// test route
app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});


app.post("/analyze", (req, res) => {
  const { filename } = req.body;

  // 🎯 Random score
  const score = Math.floor(Math.random() * 40) + 60; // 60–100

  // 🎯 Smart feedback based on score
  let feedback = [];

  if (score > 80) {
    feedback = [
      "Great resume! Just improve formatting",
      "Add more measurable achievements",
      "Optimize for ATS keywords",
    ];
  } else if (score > 70) {
    feedback = [
      "Add more technical skills",
      "Improve project descriptions",
      "Use strong action verbs",
    ];
  } else {
    feedback = [
      "Your resume needs improvement",
      "Add more projects",
      "Include internships or experience",
    ];
  }

  res.json({
    score,
    feedback,
  });
});
// start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});