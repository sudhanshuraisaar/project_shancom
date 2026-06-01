import dotenv from "dotenv";
import { app } from "./app.js";
import { connectDB } from "./config/db.js";

dotenv.config();

const port = process.env.PORT || 5000;

const ready = process.env.MOCK_DB === "true" ? Promise.resolve() : connectDB();

ready.then(() => {
  app.listen(port, () => console.log(`Shancom API running on port ${port}`));
});
