const forbiddenKeywords = [
    "drop",
    "delete",
    "update",
    "insert",
    "alter",
    "truncate",
    "create",
    "grant",
    "revoke"
];

const validateQuery = (query) => {
    if (!query) return false;

    const lower = query.toLowerCase().trim();

    if (!lower.startsWith("select")) {
        return false;
    }

    for (const keyword of forbiddenKeywords) {
        if (lower.includes(keyword)) {
            return false;
        }
    }

    return true;
};

export default validateQuery;