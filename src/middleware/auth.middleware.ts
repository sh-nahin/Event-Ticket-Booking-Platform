import { NextFunction, Request, Response } from "express";
import jwt, { JwtPayload } from "jsonwebtoken";
import config from "../config/env";
import AppError from "../utils/AppError";
import { TUserRole } from "../types";

const auth = (...roles: TUserRole[]) => {
    return (req: Request, res: Response, next: NextFunction) => {
        try {
            const authHeader = req.headers.authorization;
            if (!authHeader) {
                throw new AppError(401, "You are not authorized");
            }

            // supports both "Bearer <token>" and "<token>"
            const token = authHeader.replace(/^Bearer\s+/i, "").trim();
            if (!token) {
                throw new AppError(401, "You are not authorized");
            }

            let decoded: JwtPayload;
            try {
                decoded = jwt.verify(token, config.jwt_secret) as JwtPayload;
            } catch (error) {
                throw new AppError(401, "Invalid or expired token");
            }

            if (typeof decoded.id !== "number" || !decoded.role) {
                throw new AppError(401, "Invalid token");
            }

            req.user = { id: decoded.id, role: decoded.role };

            if (roles.length && !roles.includes(decoded.role)) {
                throw new AppError(403, "You do not have permission to access this resource");
            }

            next();
        } catch (error) {
            next(error);
        }
    };
};

export default auth;
