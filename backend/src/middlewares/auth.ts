import { RequestHandler } from "express";
import jwt from "jsonwebtoken";
import type { AuthPayload } from "../types/auth";

export const authenticate: RequestHandler = (req, res, next) => {
    const token = req.headers.authorization?.split(" ")[1] as string;
    if (!token) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  try {
    const secret = process.env.JWT_SECRET;
    if (!secret) {
      return res.status(500).json({ message: "JWT_SECRET is not set" });
    }

    const decoded = jwt.verify(token, secret) as unknown as AuthPayload;
    req.user = decoded;
    next();
  } catch {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};
