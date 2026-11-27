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

app.get("/users/:id", async (req, res) => {
  try {
    console.log("Fetching a single user");
    const id = req.params.id;
    const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);

    if (!response.ok) {
      return res.status(404).json({ error: "User not found" });
    }

    const user = await response.json();
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: "Something went wrong, user not found" });
  }
});

app.get("/users/:id/posts", async (req, res) => {
  try {
    const id = req.params.id;
    const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}/posts`);

    if (!response.ok) {
      return res.status(response.status).json({ error: "Failed to fetch posts" });
    }

    const posts = await response.json();
    res.json(posts);
  } catch (error) {
    res.status(500).json({ error: "Server error while fetching posts" });
  }
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});