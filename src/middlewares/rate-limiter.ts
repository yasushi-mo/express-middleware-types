import type { Request, Response, NextFunction } from "express";

type RateLimitOptions = {
  windowMs: number; // 時間窓（ミリ秒）
  max: number; // 最大リクエスト数
};

// 簡単なレート制限ミドルウェア
export const createRateLimit = (options: RateLimitOptions) => {
  const requests = new Map<string, number[]>();

  return (req: Request, res: Response, next: NextFunction) => {
    const ip = req.ip || req.socket.remoteAddress || "unknown";
    const now = Date.now();

    if (!requests.has(ip)) {
      requests.set(ip, []);
    }

    const userRequests = requests.get(ip)!;

    // 古いリクエストを削除
    const validRequests = userRequests.filter(
      (timestamp) => now - timestamp < options.windowMs
    );

    if (validRequests.length >= options.max) {
      return res.status(429).json({
        error: "Too Many Requests",
        retryAfter: Math.ceil(options.windowMs / 1000),
      });
    }

    validRequests.push(now);
    requests.set(ip, validRequests);

    next();
  };
};
