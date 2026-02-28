import "./env.js";
import express from "express";
import cors from "cors";


import connectMongo from "./config/mongodb.js";

import assignmentRoutes from "./routes/assignmentRoutes.js";
import queryRoutes from "./routes/queryRoutes.js";
import hintRoutes from "./routes/hintRoutes.js";


const app = express();

app.use(cors());
app.use(express.json());

await connectMongo();

app.use("/api/assignments", assignmentRoutes);
app.use("/api/query", queryRoutes);
app.use("/api/hint", hintRoutes);

app.get("/", (req, res) => {
    res.send("Cipherschools Backend Running ");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
