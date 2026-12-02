import bcrypt from "bcrypt";
import jwt, { SignOptions } from "jsonwebtoken";
import config from "../../config/env";
import AppError from "../../utils/AppError";
import { ILoginUser, IUser } from "./auth.interface";
import { authRepository } from "./auth.repository";

const signupUser = async (payload: IUser) => {
    const email = payload.email.toLowerCase();

    const isUserExists = await authRepository.getUserByEmailFromDB(email);
    if (isUserExists) {
        throw new AppError(409, "Your Email already registered");
    }

    const hashedPassword = await bcrypt.hash(payload.password, 10);

    const result = await authRepository.createUserIntoDB({
        name: payload.name,
        email,
        password: hashedPassword,
        role: payload.role || "attendee",
    });
    return result;
};

const loginUser = async (payload: ILoginUser) => {
    const user = await authRepository.getUserByEmailFromDB(payload.email.toLowerCase());
    if (!user) {
        throw new AppError(401, "Invalid email or password");
    }

    const isPasswordMatched = await bcrypt.compare(payload.password, user.password);
    if (!isPasswordMatched) {
        throw new AppError(401, "Invalid email or password");
    }

    const jwtPayload = { id: user.id, role: user.role };
    const token = jwt.sign(jwtPayload, config.jwt_secret, {
        expiresIn: config.jwt_expires_in as SignOptions["expiresIn"],
    });

    return {
        token,
        user: {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
        },
    };
};

export const authService = {
    signupUser,
    loginUser,
};
