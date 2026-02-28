import mongoose from "mongoose";

const AssignmentSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
        },
        difficulty: {
            type: String,
            enum: ["Easy", "Medium", "Hard"],
            required: true,
        },
        description: {
            type: String,
        },
        question: {
            type: String,
            required: true,
        },
        sampleTables: [
            {
                tableName: String,
                columns: [
                    {
                        columnName: String,
                        dataType: String,
                    },
                ],
                rows: {
                    type: Array,
                    default: [],
                },
            },
        ],
        expectedOutput: {
            type: mongoose.Schema.Types.Mixed,
        },
    },
    { timestamps: true }
);

const Assignment = mongoose.model("Assignment", AssignmentSchema);

export default Assignment;