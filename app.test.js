const request = require("supertest");
const { app, saludar } = require("./app");

describe("Pruebas de la aplicación Hola Mundo", () => {
  describe("GET /", () => {
    it("debe retornar mensaje de hola mundo", async () => {
      const response = await request(app).get("/");

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty("message");
      expect(response.body.message).toBe("Hola Mundo - DevOps CI/CD");
    });

    it("debe retornar timestamp", async () => {
      const response = await request(app).get("/");

      expect(response.body).toHaveProperty("timestamp");
      expect(response.body.timestamp).toBeTruthy();
    });

    it("debe retornar versión", async () => {
      const response = await request(app).get("/");

      expect(response.body.version).toBe("1.0.0");
    });
  });

  describe("GET /health", () => {
    it("debe retornar status OK", async () => {
      const response = await request(app).get("/health");

      expect(response.status).toBe(200);
      expect(response.body.status).toBe("OK");
    });
  });

  describe("Función saludar", () => {
    it("debe saludar correctamente", () => {
      expect(saludar("Juan")).toBe("Hola, Juan!");
    });

    it("debe saludar con cualquier nombre", () => {
      expect(saludar("DevOps")).toBe("Hola, DevOps!");
    });
  });
});
