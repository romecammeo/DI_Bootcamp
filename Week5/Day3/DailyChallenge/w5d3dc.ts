function validateUnionType(
    value: any,
    allowedTypes: string[]
): boolean {
    const valueType = typeof value;

    for (const allowedType of allowedTypes) {
        if (valueType === allowedType) {
            return true;
        }
    }

    return false;
}

// Example usage
console.log(validateUnionType("hello", ["string", "number"])); // true
console.log(validateUnionType(42, ["string", "number"])); // true
console.log(validateUnionType(true, ["string", "number"])); // false
console.log(validateUnionType(false, ["boolean"])); // true
console.log(validateUnionType(42, [])); // false
