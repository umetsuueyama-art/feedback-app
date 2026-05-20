const express = require("express");
const app = express();

app.use(express.urlencoded({ extended: true }));

app.set("view engine", "ejs");

const feedbacks = [];

// Página inicial
app.get("/", (req, res) => {
    res.render("index");
});

// Enviar feedback
app.post("/feedbacks/enviar", (req, res) => {

    const { nome, comentario } = req.body;

    feedbacks.push({
        nome,
        comentario
    });

    res.redirect("/feedbacks/lista");
});

// Listar feedbacks
app.get("/feedbacks/lista", (req, res) => {

    res.render("lista", {
        feedbacks
    });

});

// Remover feedback
app.post("/feedbacks/remover", (req, res) => {

    const { index } = req.body;

    feedbacks.splice(index, 1);

    res.redirect("/feedbacks/lista");
});

app.listen(3000, () => {
    console.log("Servidor rodando em http://localhost:3000");
});