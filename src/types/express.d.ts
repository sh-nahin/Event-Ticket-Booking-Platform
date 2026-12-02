import type { TUserRole } from "./index";

declare global {
    namespace Express {
        interface Request {
            user?: {
                id: number;
                role: TUserRole;
            };
        }
    }
}
