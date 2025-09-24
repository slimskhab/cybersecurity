const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const dotenv = require("dotenv");
const { migrate } = require("./services/db");
const auth = require("./middleware/auth");
const ingredientRouter = require("./routers/ingredientRouter");
const modelRouter = require("./routers/modelRouter");
const processRouter = require("./routers/processRouter");

dotenv.config();

const app = express();
const port = process.env.PORT || 4000;

app.use(cors());
app.use(bodyParser.json({ limit: "1mb" }));
app.use(auth);

// Health
app.get("/health", (req, res) => {
  res.json({ ok: true });
});

// Very simple demo auth route issuing JWT
app.post("/auth/login", (req, res) => {
  const { username, password } = req.body || {};
  if (username && password) {
    const jwt = require("jsonwebtoken");
    const token = jwt.sign(
      { sub: username, role: "user" },
      process.env.JWT_SECRET || "dev-secret",
      { expiresIn: "2h" }
    );
    return res.json({ token });
  }
  return res.status(400).json({ error: "Missing credentials" });
});

// Routers
app.use("/ingredients", ingredientRouter);
app.use("/models", modelRouter);
app.use("/processes", processRouter);

migrate()
  .then(() => {
    app.listen(port, () => {
      console.log(`API listening on http://localhost:${port}`);
    });
  })
  .catch((err) => {
    console.error("Migration failed", err);
    process.exit(1);
  });
