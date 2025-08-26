const express = require("express");
const validador = require("./validador/filtros");

const app = express();

//Esto es para cambiar el formato por defecto de como recibir informacion en un post
app.use(express.json());

app.post("/validador", (req, res) => {
  const data = req.body;

  const resul = data.filter((e) => validador.some((v) => !v.fn(e.password)));

  res.status(201).json(resul);
});

app.listen(3001, () => {
  console.log("App iniciada en el puerto 3001");
});
