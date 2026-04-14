# Usa una imagen base de Node.js
FROM node:18

# Establece el directorio de trabajo dentro del contenedor
WORKDIR /app

# Copia los archivos necesarios para instalar dependencias desde la subcarpeta proyecto-backend
COPY proyecto-graphql/package*.json ./

# Instala las dependencias
RUN npm install

# Copia el resto de los archivos de la aplicación desde la subcarpeta proyecto-backend
COPY proyecto-graphql/ .

# Expone el puerto en el que se ejecutará la aplicación
EXPOSE 3000

# Comando para iniciar la aplicación
CMD ["npm", "run", "start"]