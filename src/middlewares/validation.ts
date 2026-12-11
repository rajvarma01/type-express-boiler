import type { NextFunction, Request, Response } from "express";
import type Joi from "joi";
import { AppError } from "../utils/AppError.js";

interface schemaOptionType {
    params?: Joi.ObjectSchema;
    query?: Joi.ObjectSchema;
    body?: Joi.ObjectSchema;
}

export const validate = (schemas: schemaOptionType) => {
    return (req: Request, res: Response, next: NextFunction) => {
        const errors: string[] = [];

        for (const key of ['params', 'query', 'body'] as const) {
            const schema = schemas[key];
            if (!schema) {
                continue;
            }
            const { error, value } = schema.validate(req[key], {
                abortEarly: false,
                stripUnknown: true
            });

            if (error) {
                errors.push(
                    ...error.details.map((detail) => detail.message)
                )
            } else {
                Object.assign(req[key], value);
            }


        }

        if (errors.length) {
            return next(new AppError(errors.join(", "), 400))
        }
        next();
    }
}