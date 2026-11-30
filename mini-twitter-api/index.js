const express = require("express");
const app = express();

// Parse incoming JSON request bodies into req.body
app.use(express.json());

// Allow requests from your Lab 7 frontend (CORS)
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  res.header("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.sendStatus(204);
  next();
});

// In-memory storage
let posts = [];
let nextPostId = 1;
let nextCommentId = 1;

// 1. Read all posts: GET /posts
app.get("/posts", (req, res) => {
  res.json(posts);
});

// 2. Read a single post: GET /posts/:id (used by getPostDetails in api.js)
app.get("/posts/:id", (req, res) => {
  const postId = Number(req.params.id);
  const post = posts.find((p) => p.id === postId);

  if (!post) {
    return res.status(404).json({ error: "Post not found" });
  }
  res.json(post);
});

// 3. Upload a post: POST /posts
app.post("/posts", (req, res) => {
  const newPost = {
    id: nextPostId++,
    name: req.body.name,
    content: req.body.content,
    comments: [],
  };
  posts.push(newPost);
  console.log("Added post:", newPost);
  res.status(201).json(newPost);
});

// 4. Edit a post: PUT /posts/:id
app.put("/posts/:id", (req, res) => {
  const postId = Number(req.params.id);
  const post = posts.find((p) => p.id === postId);

  if (!post) {
    return res.status(404).json({ error: "Post not found" });
  }
  if (req.body.name !== undefined) post.name = req.body.name;
  if (req.body.content !== undefined) post.content = req.body.content;

  res.json(post);
});

// 5. Delete a post: DELETE /posts/:id
app.delete("/posts/:id", (req, res) => {
  const postId = Number(req.params.id);
  const index = posts.findIndex((p) => p.id === postId);

  if (index === -1) {
    return res.status(404).json({ error: "Post not found" });
  }
  const deleted = posts.splice(index, 1)[0];
  res.json(deleted);
});

// 6. Read post comments: GET /posts/:id/comments
app.get("/posts/:id/comments", (req, res) => {
  const postId = Number(req.params.id);
  const post = posts.find((p) => p.id === postId);

  if (!post) {
    return res.status(404).json({ error: "Post not found" });
  }
  res.json(post.comments);
});

// 7. Add a comment to a post: POST /posts/:id/comments
app.post("/posts/:id/comments", (req, res) => {
  const postId = Number(req.params.id);
  const post = posts.find((p) => p.id === postId);

  if (!post) {
    return res.status(404).json({ error: "Post not found" });
  }

  const newComment = {
    id: nextCommentId++,
    comment: req.body.comment,
  };
  post.comments.push(newComment);
  console.log(`Added comment to post ${postId}:`, newComment);
  res.status(201).json(newComment);
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});