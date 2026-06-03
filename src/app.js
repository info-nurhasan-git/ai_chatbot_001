 
const express = require("express");
const { chat } = require("./service/ai.chatbot");
const path = require("path");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// EJS Setup
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "../views"));

app.get("/", (req, res) => {
    res.send("Socket.IO Server Running");
});

app.get("/chatbot", (req, res) => {
    res.render("chatbot", {
        message: "",
        reply: ""
    });
});

app.post("/chat", async (req, res) => {
    try {
        const message = req.body.message;

        const reply = await chat(message);

        res.render("chatbot", {
            message,
            reply
        });

    } catch (err) {
        console.error(err);

        res.render("chatbot", {
            message: "",
            reply: err.message
        });
    }
});

module.exports = app;


