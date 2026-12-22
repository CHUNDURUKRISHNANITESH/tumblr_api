const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
//vercel --prod
//vercel logs
//vercel inspect
//vercel env rm MONGO_URL production
//vercel env add MONGO_URL production
//vercel env add SECRET_KEY production
//vercel --prod
//vercel logs https://tumblrapi.vercel.app

require("dotenv").config();

const user = require("./Routes/UserRoutes");
const postRoutes = require("./Routes/PostRoutes");
const storyRoutes = require("./Routes/StoryRoutes");
const connectDB = require("./config/db");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));
// app.use(
//   "/.well-known",
//   express.static(path.join(__dirname, "public/.well-known"))
// );

console.log("NODE_ENV:", process.env.NODE_ENV);
console.log(
  "Mongo URL exists:",
  process.env.MONGO_URL ? "YES" : "NO"
);

// Connect to MongoDB before every request
app.use(async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (err) {
    console.error("MongoDB Connection Error:", err);

    return res.status(500).json({
      success: false,
      message: "Database connection failed",
    });
  }
});

app.use("/api", user);
app.use("/api", postRoutes);
app.use("/api", storyRoutes);

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Tumblr API is running 🚀",
  });
});

app.get("/reel/:id", (req, res) => {
  const { id } = req.params;

  res.send(`
    <!DOCTYPE html>
    <html>
      <head>
        <title>Opening Tumblr...</title>

        <script>
          window.location.href = "tumblr://reel/${id}";

          setTimeout(() => {
            window.location.href =
              "https://play.google.com/store/apps/details?id=com.tumblr";
          }, 2000);
        </script>
      </head>

      <body>
        <h2>Opening Tumblr...</h2>
      </body>
    </html>
  `);
});

const PORT = process.env.PORT || 5000;

if (process.env.NODE_ENV !== "production") {
  app.listen(PORT, () => {
    console.log(`🚀 Server started on port ${PORT}`);
  });
}

module.exports = app;