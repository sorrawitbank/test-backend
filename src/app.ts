import express from "express";
import testRoutes from "./routes/test.routes";
import loggerMiddleware from "./middlewares/logger.middleware";

const app = express();

app.use(express.json());
app.use(loggerMiddleware);

// Routes
app.use("/api/test", testRoutes);

export default app;
