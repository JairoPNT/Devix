# --- Stage 1: Compilar la aplicación React ---
FROM node:18-alpine AS build

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

# Inyectar la URL de API de producción o VPS si es provista en build-time
ARG VITE_API_URL
ENV VITE_API_URL=$VITE_API_URL

RUN npm run build

# --- Stage 2: Servir archivos estáticos con Nginx ---
FROM nginx:1.23-alpine

# Copiar la compilación al directorio web de Nginx
COPY --from:build /app/dist /usr/share/nginx/html

# Copiar configuración personalizada de Nginx para SPA (React Router)
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
