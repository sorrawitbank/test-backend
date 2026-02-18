import { Request, Response } from "express";

export const getHealthCheck = (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: "API is working!",
    timestamp: new Date(),
  });
};

export const getHello = (req: Request, res: Response) => {
  const name = req.query.name || "Guest";

  res.status(200).json({
    success: true,
    message: `Hello ${name}`,
  });
};
