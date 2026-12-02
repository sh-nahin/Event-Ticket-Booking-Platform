import { TUserRole } from "../../types";

export interface IUser {
    name: string;
    email: string;
    password: string;
    role?: TUserRole;
}

export interface ILoginUser {
    email: string;
    password: string;
}
