type TErrorDetails = {
    field: string;
    message: string;
};

class AppError extends Error {
    public statusCode: number;
    public errors?: TErrorDetails[];

    constructor(statusCode: number, message: string, errors?: TErrorDetails[]) {
        super(message);
        this.statusCode = statusCode;
        this.errors = errors;
    }
}

export default AppError;