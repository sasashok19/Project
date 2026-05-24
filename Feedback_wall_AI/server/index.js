require("dotenv").config({ path: require("path").join(__dirname, "../.env") });
const express = require("express");
const cors = require("cors");
const initDb = require("./db/initDb");
const feedbacksRouter = require("./routes/feedbacks");

const app = express();
const PORT = process.env.PORT || 3001;

app.use(
  cors({
    origin: ["http://localhost:5173", "https://feedbackwall-beta.vercel.app"],
  }),
);
app.use(express.json());

initDb();

app.use("/api/feedbacks", feedbacksRouter);
app.get("/api/health", (req, res) => res.json({ status: "ok" }));


app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
