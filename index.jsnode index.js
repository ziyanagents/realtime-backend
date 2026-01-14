import express from "express";
import cors from "cors";
import dayjs from "dayjs";

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ status: "Realtime backend running" });
});

app.get("/time", (req, res) => {
  const now = dayjs().format("YYYY-MM-DD HH:mm:ss");
  res.json({
    realtime: true,
    currentTime: now,
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Realtime backend running on http://localhost:${PORT}`);
});

