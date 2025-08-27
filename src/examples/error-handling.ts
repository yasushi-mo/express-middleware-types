import express from "express";
import { errorHandler } from "../middlewares/error-handler.js";

const app = express();

// 通常のルート
app.get("/", (req, res) => {
  res.send("Hello World!");
});

// エラーを発生させるルート
app.get("/error", (req, res, next) => {
  const error = new Error("Test error");
  next(error); // エラーをエラーハンドリングミドルウェアに渡す
});

// エラーハンドリングミドルウェアは最後に定義
app.use(errorHandler);
