const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
  // ตรวจสอบ Authorization header ก่อน
  const authHeader = req.headers["authorization"];
  let token = authHeader && authHeader.split(" ")[1];

  // ถ้า header ไม่มี token ให้ลองดูจาก cookie
  if (!token && req.cookies) {
    token = req.cookies.token;
  }

  if (!token) return res.status(401).json({ error: "No token provided" });

  try {
    const decoded = jwt.verify(token, "secretkey");
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(403).json({ error: "Invalid token" });
  }
};
