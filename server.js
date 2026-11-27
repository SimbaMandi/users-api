const express = require("express");
const app = express();

app.get("/users", async (req, res) => {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");

    if (!response.ok) {
      return res.status(response.status).json({ error: "Failed to fetch users" });
    }

    const users = await response.json();
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: "Server error while fetching users" });
  }
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});