import { Request, Response } from "express";
import {
  addUser,
  loginUser,
  UserAlreadyExistsError,
  InvalidCredentialsError,
} from "../services/user";

export const addUserController = async (req: Request, res: Response) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res
      .status(400)
      .json({ message: "Name, email and password are required" });
  }

  try {
    const newUser = await addUser({ name, email, password });
    return res.status(201).json(newUser);
  } catch (error) {
    if (error instanceof UserAlreadyExistsError) {
      return res.status(400).json({ message: error.message });
    }

    console.error("Failed to add user:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const loginUserController = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res
      .status(400)
      .json({ message: "Email and password are required" });
  }

  try {
    const result = await loginUser({ email, password });
    return res.status(200).json(result);
  } catch (error) {
    if (error instanceof InvalidCredentialsError) {
      return res.status(401).json({ message: error.message });
    }

    console.error("Failed to login user:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};
