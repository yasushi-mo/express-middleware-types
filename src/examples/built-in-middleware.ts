import express from "express";
import path from "path";

const app = express();

// 静的ファイルを配信
app.use(express.static("public"));

// 特定のパスで静的ファイルを配信
app.use("/static", express.static(path.join(__dirname, "public")));

// 仮想パスプレフィックスを使用
app.use("/assets", express.static("public"));
