import { AppError } from "../utils/AppError.js";
import type { Request, Response, NextFunction } from "express";

export const errorHandler = (err: Error, req: Request, res: Response, next: NextFunction) => {
    console.log(err);
    const statusCode = err instanceof AppError ? err.statusCode : 500;
    const message = err instanceof AppError ? err.message : "Internal server error";
    res.status(statusCode).json({
        success: false,
        message,
        data: null
    });
}