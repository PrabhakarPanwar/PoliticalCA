import express from "express";
import router from "./routes/root.js";

const app = express();
const PORT = process.env.PORT;

app.use(router);

app.listen(PORT, () => console.log("Working", PORT));
