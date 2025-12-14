const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.json({
    message: "Hola Mundo - DevOps CI/CD",
    timestamp: new Date().toISOString(),
    version: "1.0.0",
  });
});

app.get("/health", (req, res) => {
  res.status(200).json({ status: "OK" });
});

// Función auxiliar para testing
function saludar(nombre) {
  return `Hola, ${nombre}!`;
}

// Solo iniciar servidor si no estamos en modo test
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Servidor corriendo en puerto ${PORT}`);
  });
}

module.exports = { app, saludar };
