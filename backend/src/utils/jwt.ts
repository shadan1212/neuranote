import jwt from "jsonwebtoken";
import mongoose from "mongoose";

const generateToken = (userId: mongoose.Types.ObjectId): string => {
  if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET or JWT_EXPIRES_IN not defined in .env file");
  }

  return jwt.sign({ userId }, process.env.JWT_SECRET as string, {
    expiresIn: "30d",
  });
};

export default generateToken;
