const pool = require("../db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { validatePassword } = require("../utils/helper");

const JWT_SECRET = "secretkey";

// Register
exports.register = async (req, res) => {
  try {
    const {
      username,
      password,
      type, // ประเภทบริษัท (ต้องใส่)
      company_name,
      tax_id,
      address_no,
      moo,
      village,
      soi,
      road,
      subdistrict,
      district,
      province,
      zipcode,
      contact_prefix,
      contact_firstname,
      contact_lastname,
      phone,
      email,
      ref_code,
    } = req.body;

    // Password validation
    if (!validatePassword(password)) {
      return res.status(400).json({
        error:
          "Password must be 8-20 chars, include uppercase, lowercase, number",
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Insert user
    const userResult = await pool.query(
      "INSERT INTO users (username, password_hash) VALUES ($1, $2) RETURNING id",
      [username, hashedPassword]
    );
    const user_id = userResult.rows[0].id;

    // Insert company info (type ต้องใส่เพราะ NOT NULL)
    await pool.query(
      `INSERT INTO companies 
      (user_id, type, company_name, tax_id, address_no, moo, village, soi, road, subdistrict, district, province, zipcode, contact_prefix, contact_firstname, contact_lastname, phone, email, ref_code)
      VALUES
      ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19)`,
      [
        user_id,
        type,
        company_name,
        tax_id,
        address_no,
        moo,
        village,
        soi,
        road,
        subdistrict,
        district,
        province,
        zipcode,
        contact_prefix,
        contact_firstname,
        contact_lastname,
        phone,
        email,
        ref_code,
      ]
    );

    res.json({ message: "Register successful" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};

// Login
exports.login = async (req, res) => {
  try {
    const { username, password } = req.body;

    const userResult = await pool.query(
      "SELECT * FROM users WHERE username = $1",
      [username]
    );
    if (userResult.rows.length === 0)
      return res.status(400).json({ error: "User not found" });

    const user = userResult.rows[0];
    const match = await bcrypt.compare(password, user.password_hash);
    if (!match) return res.status(400).json({ error: "Incorrect password" });

    // สร้าง JWT
    const token = jwt.sign({ user_id: user.id }, JWT_SECRET, {
      expiresIn: "1h",
    });

    // ส่ง token เป็น cookie
    res.cookie("token", token, {
      httpOnly: true, // JS อ่านไม่ได้
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 1000, // 1 ชั่วโมง
    });

    res.json({ message: "Login successful", user_id: user.id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};

exports.logout = async (req, res) => {
  try {
    res.clearCookie("token");
    res.json({ message: "Logout successful" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};
