import AppError from "./AppError";

const parseId = (value: string | string[] | undefined) => {
    const id = Array.isArray(value) ? 
    value[0] : value;
    if (!id || !/^\d+$/.test(id) || Number(id) <= 0 || Number(id) > 2147483647) {
        throw new AppError(400, "Invalid id", [{ field: "id", message: "Id must be a positive integer" }]);
    }
    return Number(id);
};

export default parseId;
