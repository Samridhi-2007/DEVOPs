const express = require("express");
const app = express();
const PORT = 3000;

app.get("/", (req, res) => {
  res.send(
    "Hello from Node.js multi-stage Docker container! This is Samridhi Prakash 2400033012",
  );
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
