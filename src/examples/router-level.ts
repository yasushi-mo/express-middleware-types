import express from "express";

const app = express();
const router = express.Router();

// すべてのリクエストに対して実行されるルーターレベルミドルウェア
router.use((req, res, next) => {
  console.log("Time:", Date.now());
  next();
});

// 特定のパスに対するミドルウェアサブスタック
router.use(
  "/user/:id",
  (req, res, next) => {
    console.log("Request URL:", req.originalUrl);
    next();
  },
  (req, res, next) => {
    console.log("Request Type:", req.method);
    next();
  }
);

// GET リクエストを処理するミドルウェアサブスタック
router.get(
  "/user/:id",
  (req, res, next) => {
    if (req.params.id === "0") next("route");
    else next();
  },
  (req, res, next) => {
    res.send("regular user");
  }
);

// 特別なユーザー用のハンドラー
router.get("/user/:id", (req, res, next) => {
  console.log(req.params.id);
  res.send("special user");
});

// ルーターをアプリにマウント
app.use("/", router);
