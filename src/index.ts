import express from "express";
import cookieParser from "cookie-parser";
import helmet from "helmet";
import cors from "cors";
import morgan from "morgan";
import { customErrorHandler } from "./middlewares/custom-error-handler.js";
import { createRateLimit } from "./middlewares/rate-limiter.js";

const app = express();
const port = 3000;

// サードパーティミドルウェア
app.use(helmet()); // セキュリティ
app.use(cors()); // CORS
app.use(morgan("combined")); // ログ
app.use(cookieParser()); // クッキーパース

// 組み込みミドルウェア
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

// カスタムアプリケーションレベルミドルウェア
app.use(createRateLimit({ windowMs: 60000, max: 100 })); // レート制限

// ルーターレベルミドルウェア
const apiRouter = express.Router();

apiRouter.use((req, res, next) => {
  console.log(`API Request: ${req.method} ${req.path}`);
  next();
});

apiRouter.get("/users/:id", (req, res) => {
  res.json({ id: req.params.id, name: "Test User" });
});

apiRouter.post("/users", (req, res) => {
  res.status(201).json({ message: "User created", data: req.body });
});

app.use("/api", apiRouter);

// 通常のルート
app.get("/", (req, res) => {
  res.json({ message: "Express Middleware Example" });
});

// エラーを発生させるテストルート
app.get("/test-error", (req, res, next) => {
  const error = new Error("Test error") as any;
  error.status = 400;
  next(error);
});

// エラーハンドリングミドルウェア（最後に配置）
app.use(customErrorHandler);

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
