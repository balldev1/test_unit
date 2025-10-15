const pool = require("../db");

const createUser = async ({ username, password_hash, type }) => {
  const result = await pool.query(
    `INSERT INTO users (username, password_hash, type)
     VALUES ($1, $2, $3) RETURNING *`,
    [username, password_hash, type]
  );
  return result.rows[0];
};

const getUserByUsername = async (username) => {
  const result = await pool.query("SELECT * FROM users WHERE username = $1", [
    username,
  ]);
  return result.rows[0];
};

module.exports = {
  createUser,
  getUserByUsername,
};
