const path = require("path");
require("dotenv").config();
require("dotenv").config({ path: path.join(__dirname, "..", ".env") });
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db/db");
const { publicRoute } = require("./routes/public.routes");
const { postRoute } = require("./routes/post.routes");
const { authentication } = require("./middlewares/authentication");

const app = express();

const allowedOrigins = (process.env.FRONTEND_URL || "http://localhost:5173")
  .split(",")
  .map((url) => url.trim().replace(/\/+$/, ""))
  .filter(Boolean);

app.use(express.json());
app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin.replace(/\/+$/, ""))) {
        return callback(null, true);
      }
      return callback(new Error("Not allowed by CORS"));
    },
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.get("/health", (req, res) => {
  res.status(200).json({ message: "Server health is good" });
});

const ensureDB = async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch {
    res.status(503).json({
      message: "Database connection unavailable. Check MongoDB Atlas network access.",
    });
  }
};

// Routes
app.use("/v1", ensureDB, publicRoute);
app.use("/posts", ensureDB, authentication, postRoute);

const port = process.env.PORT || 8080;
if (require.main === module) {
  connectDB()
    .then(() => {
      app.listen(port, () => {
        console.log(`Server is running on port ${port}`);
      });
    })
    .catch(() => {
      process.exit(1);
    });
}

module.exports = app;
