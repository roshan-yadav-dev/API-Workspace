export function formatJsonString(value) {
    return JSON.stringify(JSON.parse(value), null, 2);
}

export function isJsonString(value) {
    if (!value.trim()) {
        return false;
    }

    try {
        JSON.parse(value);
        return true;
    } catch {
        return false;
    }
}

export function tryFormatJson(value, setter) {
    try {
        setter(formatJsonString(value));
    } catch {
        // Invalid JSON — leave unchanged
    }
}
