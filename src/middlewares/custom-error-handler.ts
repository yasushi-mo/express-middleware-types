import type { Request, Response, NextFunction } from "express";

type CustomError = Error & {
  status?: number;
};

export const customErrorHandler = (
  err: CustomError,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  // デフォルトのエラー設定
  const status = err.status || 500;
  const message = err.message || "Internal Server Error";

  // 開発環境でのみスタックトレースを表示
  const response =
    process.env.NODE_ENV === "development"
      ? { error: message, stack: err.stack }
      : { error: message };

  console.error(`Error ${status}: ${message}`);
  res.status(status).json(response);
};
