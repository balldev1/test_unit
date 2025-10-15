const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const authRoutes = require("./routes/auth");
const profileRoutes = require("./routes/profile");
const cookieParser = require("cookie-parser");
const app = express();
const PORT = 3000;

// Middleware
app.use(cors({ origin: "http://localhost:5500", credentials: true }));
app.use(bodyParser.json());
app.use(cookieParser());

// Routes
app.use("/api", authRoutes);
app.use("/api", profileRoutes);

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
