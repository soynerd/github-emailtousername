import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import githubUsername from "github-username";

const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.post("/api/find-username", async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) return res.status(400).json({ error: "Email required" });

    const username = await githubUsername(email);
    res.json({ username });
  } catch (err) {
    res.status(500).json({ error: "Not found or error occurred" });
  }
});

app.listen(3000, () => {
  console.log("http://localhost:3000");
});
