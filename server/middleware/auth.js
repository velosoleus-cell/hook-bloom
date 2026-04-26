const jwt = require("jsonwebtoken");

module.exports = function (req, res, next) {
  const header = req.header("Authorization");

  if (!header) {
    return res.status(401).json({ error: "No token" });
  }

  try {
    const token = header.replace("Bearer ", "");
    const decoded = jwt.verify(token, "secretkey");

    req.user = decoded;
    next();

  } catch (err) {
    res.status(401).json({ error: "Invalid token" });
  }
};