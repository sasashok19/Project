require("dotenv").config({ path: require("path").join(__dirname, "../.env") });
const express = require("express");
const path = require("path");
const cors = require("cors");
const initDb = require("./db/initDb");
const feedbacksRouter = require("./routes/feedbacks");

const app = express();
const PORT = process.env.PORT || 3001;
const CLIENT_DIST = path.join(__dirname, "../client/dist");

app.use(
  cors({
    origin: ["http://localhost:5173", "https://feedbackwall-beta.vercel.app/"],
  }),
);
app.use(express.json());

initDb();

app.use("/api/feedbacks", feedbacksRouter);
app.get("/api/health", (req, res) => res.json({ status: "ok" }));

app.use(express.static(CLIENT_DIST));
app.get("*", (req, res) => res.sendFile(path.join(CLIENT_DIST, "index.html")));

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
