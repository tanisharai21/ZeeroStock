const express = require("express");
const cors = require("cors");
const path = require("path");
const inventory = require("./data");

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// ── Serve React build (production) ──────────────────────────────────────────
const clientBuild = path.join(__dirname, "..", "client", "dist");
app.use(express.static(clientBuild));

// ── API: GET /search ─────────────────────────────────────────────────────────
app.get("/search", (req, res) => {
  const { q, category, minPrice, maxPrice } = req.query;

  // Price validation
  let min, max;

  if (minPrice !== undefined && minPrice !== "") {
    min = parseFloat(minPrice);
    if (isNaN(min)) return res.status(400).json({ error: "minPrice must be a valid number." });
    if (min < 0)    return res.status(400).json({ error: "minPrice must be 0 or greater." });
  }

  if (maxPrice !== undefined && maxPrice !== "") {
    max = parseFloat(maxPrice);
    if (isNaN(max)) return res.status(400).json({ error: "maxPrice must be a valid number." });
    if (max < 0)    return res.status(400).json({ error: "maxPrice must be 0 or greater." });
  }

  if (min !== undefined && max !== undefined && min > max) {
    return res.status(400).json({ error: "minPrice cannot be greater than maxPrice." });
  }

  // Filter inventory
  const results = inventory.filter((item) => {
    if (q && q.trim() !== "") {
      if (!item.product_name.toLowerCase().includes(q.trim().toLowerCase())) return false;
    }
    if (category && category.trim() !== "") {
      if (item.category.toLowerCase() !== category.trim().toLowerCase()) return false;
    }
    if (min !== undefined && item.price < min) return false;
    if (max !== undefined && item.price > max) return false;
    return true;
  });

  return res.json({ count: results.length, results });
});

// Health check
app.get("/health", (_req, res) => res.json({ status: "ok" }));

// ── Catch-all: send React app for any non-API route ──────────────────────────
app.get("*", (_req, res) => {
  res.sendFile(path.join(clientBuild, "index.html"));
});

// Global error handler
app.use((err, _req, res, _next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Internal server error." });
});

app.listen(PORT, () => {
  console.log(`Zeerostock running on http://localhost:${PORT}`);
});
