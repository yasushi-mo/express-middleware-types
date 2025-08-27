import express from "express";
import cookieParser from "cookie-parser";
import helmet from "helmet";
import cors from "cors";
import compression from "compression";
import morgan from "morgan";

const app = express();

// セキュリティヘッダーを設定
app.use(helmet());

// CORS を有効にする
app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  })
);

// レスポンス圧縮
app.use(compression());

// HTTPリクエストロガー
app.use(morgan("combined"));

// クッキーをパース
app.use(cookieParser());

// リクエストボディをパース
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  // クッキーにアクセス
  console.log("Cookies: ", req.cookies);

  res.json({
    message: "Hello with third-party middleware!",
    cookies: req.cookies,
  });
});
