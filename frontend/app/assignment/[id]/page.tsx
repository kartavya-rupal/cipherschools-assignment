"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import api from "@/lib/api";
import SQLRunner from "@/components/SQLRunner";
import AssignmentCard from "@/components/AssignmentCard";

interface Assignment {
    _id: string;
    title: string;
    question: string;
    difficulty: string;
}

export default function AssignmentPage() {
    const params = useParams();
    const id = params?.id as string;

    const [assignment, setAssignment] = useState<Assignment | null>(null);

    useEffect(() => {
        if (!id) return;

        const fetchAssignment = async () => {
            try {
                const res = await api.get(`/assignments/${id}`);
                setAssignment(res.data);
            } catch (error) {
                console.error(error);
            }
        };

        fetchAssignment();
    }, [id]);

    if (!assignment) return <p style={styles.loading}>Loading assignment...</p>;

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <h2 style={styles.title}>{assignment.title}</h2>
            </div>
            <div style={styles.questionBox}>
                <h4 style={styles.questionLabel}>Question:</h4>
                <p style={styles.questionText}>{assignment.question}</p>
            </div>
            <SQLRunner assignment={assignment} />
        </div>
    );
}

const styles = {
    container: {
        padding: "20px",
        maxWidth: "1000px",
        margin: "0 auto",
    } as React.CSSProperties,
    header: {
        marginBottom: "20px",
    } as React.CSSProperties,
    title: {
        margin: "0",
        fontSize: "28px",
        fontWeight: "700",
        color: "#2c3e50",
    } as React.CSSProperties,
    questionBox: {
        marginBottom: "25px",
        padding: "16px",
        backgroundColor: "#f5f8fa",
        border: "1px solid #d0dce6",
        borderRadius: "6px",
    } as React.CSSProperties,
    questionLabel: {
        margin: "0 0 8px 0",
        fontSize: "14px",
        fontWeight: "600",
        color: "#2c3e50",
    } as React.CSSProperties,
    questionText: {
        margin: "0",
        fontSize: "15px",
        color: "#333",
        lineHeight: "1.6",
    } as React.CSSProperties,
    loading: {
        padding: "20px",
        textAlign: "center" as const,
        fontSize: "16px",
        color: "#666",
    } as React.CSSProperties,
};

