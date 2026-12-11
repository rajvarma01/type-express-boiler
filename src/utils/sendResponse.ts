import type { Response } from "express";

export const sendResponse = (res: Response, message: string, statusCode: number, data: unknown) => {
    return res.status(statusCode).json({
        success: true,
        message,
        data
    });
};