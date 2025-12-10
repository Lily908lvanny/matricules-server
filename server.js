const express = require("express");
const cors = require("cors");
const fs = require("fs-extra");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 10000;
const CSV_FILE = path.join(__dirname, "matricules.csv");

app.use(cors());
app.use(express.json());

// Crée le CSV si inexistant
if(!fs.existsSync(CSV_FILE)){
    fs.writeFileSync(CSV_FILE, "ID,Matricule\n");
}

function getNextID(){
    const lines = fs.readFileSync(CSV_FILE, "utf8").trim().split("\n");
    return lines.length;
}

app.post("/add", (req, res) => {
    const { matricule } = req.body;
    if(!matricule) return res.status(400).json({status:"error", message:"Pas de matricule"});
    const nextID = getNextID();
    fs.appendFileSync(CSV_FILE, `${nextID},${matricule}\n`);
    res.json({status:"ok", id: nextID});
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
