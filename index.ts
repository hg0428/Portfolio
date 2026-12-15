import express from "express";

// Preview the same generated files that are deployed, including /archive/.
const app = express();
const port = Number(process.env.PORT ?? 8080);
app.use(express.static("client", { extensions: ["html"] }));
app.listen(port, () => console.log(`Portfolio running at http://localhost:${port}`));
