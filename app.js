const express = require ("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(express.static('public'));
app.use(express.json());
app.use((req, res, next) => {
 res.header("Access-Control-Allow-Origin", "*");
 res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
 res.header("Access-Control-Allow-Headers",
"Origin, X-Requested-With, Content-Type, Accept");
 next();
});

app.post("/upload", (req, res) => {
  const misioak = req.body;
  const filePath = path.join(__dirname, "data", "quests.json");

  fs.writeFile(filePath, JSON.stringify(misioak, null, 2), (err) => {
    if (err) {
      return res.status(500).json({ message: "Errorre bat misioak gordetzeko garaian" });
    }
    res.json({ message: "Misioak gordeta" });
  });
});


app.get("/download", (req, res) => {
  const filePath = path.join(__dirname, "data", "quests.json");

  fs.readFile(filePath, "utf8", (err, data) => {
    if (err) {
      return res.status(500).json({ message: "Errore bat misioak irakurtzeko garaian" });
    }
    res.json(JSON.parse(data || "[]"));
  });
});

app.listen(PORT, () => {
  console.log(`Zerbitzaria entzuten http://localhost:${PORT}`);
});






