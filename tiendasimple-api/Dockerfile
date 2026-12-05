# ultima version de node corriendo sobre alpine linux
FROM node:lts-alpine3.24

# valor por defecto 3000
ARG API_PORT=3000 

# entorno de producción
ENV NODE_ENV=production

# enlace valor variable de entorno con el argumento
ENV PORT=${API_PORT}

#directorio de trabajo
WORKDIR /app

COPY ./tiendasimple-api/package*.json ./
COPY ./tiendasimple-api/package-lock.json ./

# instalar dependencias
RUN npm ci

# copiar el resto del código
COPY ./tiendasimple-api/. .

# exponer el puerto de la aplicación
EXPOSE $PORT

# iniciar la aplicación
CMD ["npm", "run", "start", "--", "--host", "0.0.0.0"]

