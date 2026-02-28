interface Props {
    data: any[];
}

export default function ResultTable({ data }: Props) {
    if (!data || data.length === 0) return null;

    if (data[0]?.error) {
        return (
            <p style={styles.error}>{data[0].error}</p>
        );
    }

    const headers = Object.keys(data[0]);

    return (
        <div style={styles.tableWrapper}>
            <table style={styles.table}>
                <thead>
                    <tr style={styles.headerRow}>
                        {headers.map((header) => (
                            <th key={header} style={styles.headerCell}>
                                {header}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {data.map((row, index) => (
                        <tr key={index} style={index % 2 === 0 ? styles.rowEven : styles.rowOdd}>
                            {headers.map((header) => (
                                <td key={header} style={styles.cell}>
                                    {row[header]}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

const styles = {
    tableWrapper: {
        marginTop: "20px",
        overflowX: "auto",
    } as React.CSSProperties,
    table: {
        width: "100%",
        borderCollapse: "collapse",
        borderRadius: "6px",
        overflow: "hidden",
        boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
    } as React.CSSProperties,
    headerRow: {
        backgroundColor: "#2c3e50",
    } as React.CSSProperties,
    headerCell: {
        padding: "12px",
        color: "#fff",
        fontWeight: "600",
        textAlign: "left",
        fontSize: "14px",
    } as React.CSSProperties,
    rowEven: {
        backgroundColor: "#f9f9f9",
    } as React.CSSProperties,
    rowOdd: {
        backgroundColor: "#fff",
    } as React.CSSProperties,
    cell: {
        padding: "12px",
        borderBottom: "1px solid #e0e0e0",
        fontSize: "14px",
        color: "#333",
    } as React.CSSProperties,
    error: {
        marginTop: "20px",
        padding: "12px",
        backgroundColor: "#ffebee",
        border: "1px solid #ef5350",
        borderRadius: "6px",
        color: "#c62828",
        fontSize: "14px",
    } as React.CSSProperties,
};
