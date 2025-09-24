const jwt = require("jsonwebtoken");

const PUBLIC_ROUTES = new Set(["/health", "/auth/login"]);

function isPublicPath(path) {
  if (PUBLIC_ROUTES.has(path)) return true;
  return false;
}

module.exports = function authMiddleware(req, res, next) {
  if (isPublicPath(req.path)) return next();

  const header = req.headers["authorization"] || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;
  if (!token) return res.status(401).json({ error: "Unauthorized" });

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET || "dev-secret");
    req.user = payload;
    return next();
  } catch (e) {
    return res.status(401).json({ error: "Invalid token" });
  }
};
