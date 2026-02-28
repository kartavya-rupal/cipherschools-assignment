"use client";

import { formatDifficultyColor } from "@/lib/helpers";
import Link from "next/link";

interface Assignment {
    _id: string;
    title: string;
    difficulty: string;
    description: string;
}

interface Props {
    assignment: Assignment;
}

export default function AssignmentCard({ assignment }: Props) {
    return (
        <Link href={`/assignment/${assignment._id}`} style={{ textDecoration: "none" }}>
            <div style={styles.card}>
                <h3 style={styles.title}>{assignment.title}</h3>
                <p style={styles.description}>{assignment.description}</p>
                <span style={{ ...styles.difficulty, color: formatDifficultyColor(assignment.difficulty) }}>
                    {assignment.difficulty}
                </span>
            </div>
        </Link>
    );
}

const styles = {
    card: {
        border: "1px solid #ddd",
        padding: "16px",
        marginBottom: "12px",
        borderRadius: "6px",
        cursor: "pointer",
        backgroundColor: "#fff",
        transition: "all 0.3s ease",
        boxShadow: "0 1px 3px rgba(0, 0, 0, 0.08)",
    } as React.CSSProperties,
    title: {
        margin: "0 0 8px 0",
        fontSize: "18px",
        fontWeight: "600",
        color: "#2c3e50",
    } as React.CSSProperties,
    description: {
        margin: "0 0 12px 0",
        fontSize: "14px",
        color: "#555",
        lineHeight: "1.5",
    } as React.CSSProperties,
    difficulty: {
        display: "inline-block",
        padding: "4px 10px",
        borderRadius: "4px",
        fontSize: "12px",
        fontWeight: "600",
        backgroundColor: "#f0f0f0",
    } as React.CSSProperties,
};
