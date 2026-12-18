import express from "express";
import swaggerUi from "swagger-ui-express";
import { prisma } from "./lib/prisma";
import { swaggerSpec } from "./config/swagger";
import userRouter from "./routes/user";
import jobRouter from "./routes/job";
import interviewRouter from "./routes/interview";

const app = express();
const PORT = process.env.PORT ?? 3000;

app.use(express.json());

// Express 5 + swagger-ui-express: use serveFiles + setup on a dedicated path
app.use(
  "/docs",
  ...swaggerUi.serveFiles(swaggerSpec),
  swaggerUi.setup(swaggerSpec),
);

app.get("/", (_req, res) => {
  res.json({
    message: "Nexora API is running",
    docs: "/docs",
    neonBranch: process.env.NEON_BRANCH ?? null,
  });
});

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.get("/db", async (_req, res) => {
  try {
    const rows = await prisma.$queryRaw<{ ok: number }[]>`SELECT 1::int AS ok`;
    const userCount = await prisma.user.count();

    res.json({
      connected: true,
      selectOk: rows[0]?.ok === 1,
      userCount,
      neonBranch: process.env.NEON_BRANCH ?? null,
    });
  } catch (error) {
    console.error("Database check failed:", error);
    res.status(500).json({
      connected: false,
      error: error instanceof Error ? error.message : "Unknown database error",
    });
  }
});

app.use("/users", userRouter);
app.use("/jobs", jobRouter);
app.use("/interviews", interviewRouter);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`Swagger docs: http://localhost:${PORT}/docs`);
});

process.on("SIGINT", async () => {
  await prisma.$disconnect();
  process.exit(0);
});

process.on("SIGTERM", async () => {
  await prisma.$disconnect();
  process.exit(0);
});
