import pool from "../config/postgres.js";
import validateQuery from "../utils/validateQuery.js";

export const executeQuery = async (req, res) => {
    const { query, schema } = req.body;

    if (!validateQuery(query)) {
        return res.status(400).json({
            error: "Only SELECT queries are allowed.",
        });
    }

    try {
        await pool.query(`SET search_path TO ${schema}`);

        const result = await pool.query(query);

        res.json({
            success: true,
            rows: result.rows,
        });
    } catch (error) {
        res.status(400).json({
            error: error.message,
        });
    }
};