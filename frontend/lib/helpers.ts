export const formatDifficultyColor = (difficulty: string): string => {
    switch (difficulty) {
        case "Easy":
            return "green";
        case "Medium":
            return "orange";
        case "Hard":
            return "red";
        default:
            return "gray";
    }
};

export const isEmptyObjectArray = (arr: any[]): boolean => {
    return !arr || arr.length === 0;
};