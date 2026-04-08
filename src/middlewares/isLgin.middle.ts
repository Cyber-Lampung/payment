import type { Request, Response, NextFunction } from "express";
import { Token } from "../utils/token.utils.js";

const tokenUtils = new Token();

declare module "express-serve-static-core" {
  interface Request {
    userId?: number;
  }
}

export async function isLoginValidation(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  const token = req.cookies.accessToken;

  if (!token) {
    return res
      .status(401)
      .json({ success: false, message: "invalid your is not authorized" });
  }

  // validasi expired cookie
  const verifikasiCookie = await tokenUtils.validasiTokenExpired(token);

  const userId = verifikasiCookie.data?.userId as number;

  if (verifikasiCookie.success) {
    return res
      .status(401)
      .json({ success: false, message: "invalid your is not authorized" });
  }

  req.userId = userId;
  next();
}
