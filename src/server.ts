import express from "express";
import pino from "pino";
import pinoHttp from "pino-http";

import experimentRoute from "./routes/experiment";

const app = express();

const logger = pino({
  transport: {
    target: "pino-pretty"
  }
});

app.use(pinoHttp({ logger }));

app.get("/health", (_, res) => {
  res.json({
    status: "ok"
  });
});

app.use("/experiment", experimentRoute);

const PORT = 8080;

app.listen(PORT, () => {
  logger.info(`Server running on port ${PORT}`);
});