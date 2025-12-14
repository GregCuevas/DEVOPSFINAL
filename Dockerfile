# Usa imagen base de Node.js
FROM node:18-alpine

# Establece directorio de trabajo
WORKDIR /app

# Copia archivos de dependencias
COPY package*.json ./

# Instala dependencias de producción
RUN npm ci --only=production

# Copia código de la aplicación
COPY . .

# Expone el puerto
EXPOSE 3000

# Define variable de entorno
ENV NODE_ENV=production

# Usuario no root por seguridad
USER node

# Comando para iniciar la aplicación
CMD ["npm", "start"]