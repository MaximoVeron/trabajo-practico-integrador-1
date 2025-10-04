import cookieParser from "cookie-parser";
import cors from "cors";
import "dotenv/config";
import express from "express";
import { initDB } from "./src/config/db.js";
import router from "./src/routes/index.routes.js";

const app = express();
app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);
app.use(cookieParser());
app.use("/api", router);
const PORT = process.env.PORT;

const initServer = async () => {
  try {
    await initDB();
    app.listen(PORT, () => {
      console.log(`listening on port ${PORT}😎`);
    });
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};
initServer();
