import express from "express";

const app = express();

app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} ${req.method} ${req.url}`);
  next();
});

app.use(express.json());

const users = [
  { id: 1, name: "Leanne Graham", username: "Bret", email: "Sincere@april.biz" },
  { id: 2, name: "Ervin Howell", username: "Antonette", email: "Shanna@melissa.tv" },
  { id: 3, name: "Clementine Bauch", username: "Samantha", email: "Nathan@yesenia.net" },
];

const sendError = (res, status, message) => {
  res.status(status).json({ error: message });
};

app.get("/users", (req, res) => {
  res.status(200).json(users);
});

app.get("/users/:id", (req, res) => {
  const id = Number(req.params.id);

  const user = users.find(user => user.id === id);

  if (!user) {
    return sendError(res, 404, "User not found");
  }
  res.json(user);
});

app.get("/users/:id/posts", async (req, res) => {
  try {
    const id = req.params.id;
    const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}/posts`);

    if (!response.ok) {
      return sendError(res, response.status, "Failed to fetch posts");
    }

    const posts = await response.json();
    res.json(posts);
  } catch (error) {
    sendError(res, 500, "Server error while fetching posts");
  }
});

app.post("/users", (req, res) => {
  const newUser = {
    id: users.length > 0 ? Math.max(...users.map(user => user.id)) + 1 : 1,
    name: req.body.name,
    username: req.body.username,
    email: req.body.email,
  };

  users.push(newUser);

  res.status(201).json({
    message: "User created successfully",
    user: newUser,
  });
});

app.put("/users/:id", (req, res) => {
  const id = Number(req.params.id);

  const userIndex = users.findIndex(user => user.id === id);

  if (userIndex === -1) {
    return sendError(res, 404, "User not found");
  }

  const updatedUser = {
    id: id,
    name: req.body.name,
    username: req.body.username,
    email: req.body.email,
  };

  users[userIndex] = updatedUser;

  res.status(200).json({
    message: "User updated successfully",
    user: updatedUser,
  });
});

app.patch("/users/:id", (req, res) => {
  const id = Number(req.params.id);

  const user = users.find(user => user.id === id);

  if (!user) {
    return sendError(res, 404, "User not found");
  }

  Object.assign(user, req.body);

  res.json({
    message: "User updated successfully",
    user: user,
  });
});

app.delete("/users/:id", (req, res) => {
  const id = Number(req.params.id);

  const userIndex = users.findIndex(user => user.id === id);

  if (userIndex === -1) {
    return sendError(res, 404, "User not found");
  }

  const deletedUser = users.splice(userIndex, 1);

  res.json({
    message: "User deleted successfully",
    user: deletedUser[0],
  });
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});