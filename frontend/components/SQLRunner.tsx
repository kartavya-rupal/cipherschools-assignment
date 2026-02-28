"use client";

import { useState } from "react";
import Editor from "@monaco-editor/react";
import api from "@/lib/api";
import ResultTable from "./ResultTable";
import Hintbox from "./Hintbox";

interface Assignment {
    _id: string;
    title: string;
    question: string;
}

interface Props {
    assignment: Assignment;
}

export default function SQLRunner({ assignment }: Props) {
    const [query, setQuery] = useState<string>("");
    const [results, setResults] = useState<any[]>([]);
    const [hint, setHint] = useState<string>("");

    const executeQuery = async () => {
        try {
            const res = await api.post("/query", {
                query,
                schema: "workspace_demo",
            });

            setResults(res.data.rows);
        } catch (error: any) {
            setResults([{ error: error.response?.data?.error }]);
        }
    };

    const getHint = async () => {
        try {
            const res = await api.post("/hint", {
                question: assignment.question,
                userQuery: query,
            });

            setHint(res.data.hint);
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.editorSection}>
                <label style={styles.label}>SQL Query Editor</label>
                <Editor
                    height="300px"
                    defaultLanguage="sql"
                    value={query}
                    onChange={(value) => setQuery(value || "")}
                    theme="light"
                />
            </div>

            <div style={styles.buttonGroup}>
                <button onClick={executeQuery} style={styles.buttonPrimary}>
                    Execute Query
                </button>
                <button onClick={getHint} style={styles.buttonSecondary}>
                    Get Hint
                </button>
            </div>

            <ResultTable data={results} />
            <Hintbox hint={hint} />
        </div>
    );
}

const styles = {
    container: {
        marginTop: "20px",
    } as React.CSSProperties,
    editorSection: {
        marginBottom: "20px",
    } as React.CSSProperties,
    label: {
        display: "block",
        marginBottom: "8px",
        fontSize: "14px",
        fontWeight: "600",
        color: "#333",
    } as React.CSSProperties,
    buttonGroup: {
        marginTop: "15px",
        display: "flex",
        gap: "10px",
    } as React.CSSProperties,
    buttonPrimary: {
        padding: "10px 20px",
        backgroundColor: "#2c3e50",
        color: "#fff",
        border: "none",
        borderRadius: "4px",
        fontSize: "14px",
        fontWeight: "600",
        cursor: "pointer",
        transition: "background-color 0.3s ease",
    } as React.CSSProperties,
    buttonSecondary: {
        padding: "10px 20px",
        backgroundColor: "#34495e",
        color: "#fff",
        border: "none",
        borderRadius: "4px",
        fontSize: "14px",
        fontWeight: "600",
        cursor: "pointer",
        transition: "background-color 0.3s ease",
    } as React.CSSProperties,
};
