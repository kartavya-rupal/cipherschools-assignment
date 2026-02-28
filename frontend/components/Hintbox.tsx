interface Props {
    hint: string;
}

export default function Hintbox({ hint }: Props) {
    if (!hint) return null;

    return (
        <div style={styles.container}>
            <h4 style={styles.title}>Hint</h4>
            <p style={styles.text}>{hint}</p>
        </div>
    );
}

const styles = {
    container: {
        marginTop: "20px",
        padding: "15px",
        backgroundColor: "#e8f4f8",
        border: "1px solid #b3d9e6",
        borderRadius: "6px",
        borderLeft: "4px solid #0288d1",
    } as React.CSSProperties,
    title: {
        margin: "0 0 10px 0",
        fontSize: "16px",
        fontWeight: "600",
        color: "#0288d1",
    } as React.CSSProperties,
    text: {
        margin: "0",
        fontSize: "14px",
        color: "#333",
        lineHeight: "1.5",
    } as React.CSSProperties,
};
