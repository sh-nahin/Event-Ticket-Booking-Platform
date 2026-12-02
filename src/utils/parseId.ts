import AppError from "./AppError";

// converts :id param to a number, throws 400 if it is not a valid id
const parseId = (value: string | string[] | undefined) => {
    const id = Array.isArray(value) ? value[0] : value;
    if (!id || !/^\d+$/.test(id) || Number(id) <= 0 || Number(id) > 2147483647) {
        throw new AppError(400, "Invalid id", [{ field: "id", message: "Id must be a positive integer" }]);
    }
    return Number(id);
};

export default parseId;
