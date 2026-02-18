import express from "express";
import testRoutes from "./routes/test.routes";
import loggerMiddleware from "./middlewares/logger.middleware";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use(loggerMiddleware);

app.use("/test", testRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
