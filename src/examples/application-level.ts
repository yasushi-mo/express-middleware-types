import express from "express";

const app = express();

// すべてのリクエストに対して実行されるミドルウェア
app.use((req, res, next) => {
  console.log("Time:", Date.now());
  next();
});

// 特定のパスに対してのみ実行されるミドルウェア
app.use("/user/:id", (req, res, next) => {
  console.log("Request Type:", req.method);
  next();
});

// GETリクエストに対してのみ実行されるミドルウェア
app.get("/user/:id", (req, res, next) => {
  res.send("USER");
});
