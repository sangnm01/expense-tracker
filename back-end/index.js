import express from "express";
import fs from "fs";
import cors from "cors";

const app = express();

app.use(express.json());
app.use(cors());

function readData() {
    return JSON.parse(fs.readFileSync("./database.json"));
}

function saveData(data) {
    fs.writeFileSync("./database.json", JSON.stringify(data, null, 2));
}

app.get("/api/transactions", (req, res) => {
    res.json(readData());
});

app.post("/api/transactions", (req, res) => {
    const data = readData();
    const newItem = { id: Math.floor(Math.random() * 50000), ...req.body };
    data.push(newItem);
    saveData(data);
    res.json(newItem);
});

app.delete("/api/transactions/:id", (req, res) => {
    let data = readData();
    const id = Number(req.params.id);
    data = data.filter((item) => item.id !== id);
    saveData(data);
    res.json({ message: "Deleted" });
});

app.listen(5000, () => console.log("Server chạy tại cổng 5000"));