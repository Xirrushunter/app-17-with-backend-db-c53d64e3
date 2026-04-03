import cors from "cors";
import dotenv from "dotenv";
import express from "express";

dotenv.config();

const app = express();
const port = Number(process.env.PORT || "4100");

app.use(cors({ origin: true }));
app.use(express.json());

app.get("/api/health", (_request, response) => {
  response.json({ status: "ok", service: "workspace-expo-backend" });
});

app.listen(port, () => {
  console.log("Expo backend listening on port", port);
});
