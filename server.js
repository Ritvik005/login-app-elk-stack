const express = require("express");
const path = require("path");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public"))); // serve HTML

// Dummy login check
const USER = "admin";
const PASS = "1234";

app.post("/login", (req, res) => {
    const { username, password } = req.body;

    if (username === USER && password === PASS) {
        res.send("<h2>Login Successful ✔️</h2>");
    } else {
        res.send("<h2>Invalid Credentials ❌</h2>");
    }
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
