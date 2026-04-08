import type { Request, Response, NextFunction } from "express";

export class CustomError extends Error {
  constructor(statusCode: number, message: string) {
    super(message);
    statusCode = statusCode;
  }
}

export async function HandlingError(
  err: any,
  req: Request,
  res: Response,
  next: NextFunction,
) {
  return res
    .status(err.status || 500)
    .json({ success: false, message: err.message });
}
