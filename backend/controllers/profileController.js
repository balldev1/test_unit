const jwt = require("jsonwebtoken");
const JWT_SECRET = "secretkey";
const pool = require("../db");

exports.getProfile = async (req, res) => {
  try {
    const token = req.cookies.token;
    if (!token) return res.status(401).json({ error: "Unauthorized" });

    const decoded = jwt.verify(token, JWT_SECRET);
    const user_id = decoded.user_id;

    const result = await pool.query(
      `SELECT u.username, c.type, c.* 
       FROM users u
       JOIN companies c ON u.id = c.user_id
       WHERE u.id = $1`,
      [user_id]
    );

    if (result.rows.length === 0)
      return res.status(404).json({ error: "Profile not found" });

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};
