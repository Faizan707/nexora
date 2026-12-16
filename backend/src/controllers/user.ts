import { Request, Response } from "express";
import { addUser, UserAlreadyExistsError } from "../services/user";

export const addUserController = async (req: Request, res: Response) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: "Name, email and password are required" });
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
