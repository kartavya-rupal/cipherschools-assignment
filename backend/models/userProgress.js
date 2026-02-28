import mongoose from "mongoose";

const UserProgressSchema = new mongoose.Schema(
    {
        userId: {
            type: String,
            required: true,
        },
        assignmentId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Assignment",
            required: true,
        },
        sqlQuery: {
            type: String,
        },
        isCompleted: {
            type: Boolean,
            default: false,
        },
        attemptCount: {
            type: Number,
            default: 0,
        },
    },
    { timestamps: true }
);

const UserProgress = mongoose.model("UserProgress", UserProgressSchema);

export default UserProgress;