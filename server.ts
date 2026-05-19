import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

async function startServer() {
  // API Routes
  app.use(express.json());

  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // Mock Stripe Checkout Session
  app.post("/api/create-checkout-session", (req, res) => {
    const { items } = req.body;
    // In a real app, you would use Stripe SDK here
    res.json({ url: "/success", id: "mock_session_id" });
  });

  // Mock Order Tracking
  app.get("/api/order/:id", (req, res) => {
    res.json({
      id: req.params.id,
      status: "In Transit",
      estimatedDelivery: "2024-05-25",
      location: "Processing Center"
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
