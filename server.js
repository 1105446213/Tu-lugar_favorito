const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware para interpretar JSON
app.use(express.json());

// Carpeta public para servir encuestas y resultados
app.use(express.static(path.join(__dirname, 'public')));

// 📌 Ruta para recibir respuestas
app.post('/responder', (req, res) => {
  const nuevaRespuesta = req.body;
  nuevaRespuesta.fecha = new Date().toLocaleString();

  const filePath = path.join(__dirname, 'responses.json');
  let respuestas = [];

  if (fs.existsSync(filePath)) {
    const data = fs.readFileSync(filePath, 'utf8');
    if (data) {
      respuestas = JSON.parse(data);
    }
  }

  respuestas.push(nuevaRespuesta);
  fs.writeFileSync(filePath, JSON.stringify(respuestas, null, 2));

  res.json({ mensaje: '¡Respuesta guardada con éxito!' });
});

// 📌 Ruta para ver respuestas en JSON (para resultados.html)
app.get('/respuestas', (req, res) => {
  const filePath = path.join(__dirname, 'responses.json');

  if (fs.existsSync(filePath)) {
    const data = fs.readFileSync(filePath, 'utf8');
    try {
      res.json(JSON.parse(data));
    } catch (error) {
      res.json([]);
    }
  } else {
    res.json([]);
  }
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
