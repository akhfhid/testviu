import express from "express";
import fetch from "node-fetch";
import cors from "cors";
const app = express();
const PORT = 3000;
app.use(cors());
app.use(express.static("public"));
app.get("/proxy", async (req, res) => {
  try {
    const targetUrl = req.query.url;
    if (!targetUrl) {
      return res.status(400).send("Missing url param");
    }
    const response = await fetch(targetUrl, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64)",
        "Referer": "https://www.viu.com",
        "Origin": "https://www.viu.com"
      }
    });
    res.setHeader(
      "Content-Type",
      response.headers.get("content-type") ||
        "application/vnd.apple.mpegurl"
    );
    response.body.pipe(res);
  } catch (err) {
    console.error(err);
    res.status(500).send("Proxy error");
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
