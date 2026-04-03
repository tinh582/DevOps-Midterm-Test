FROM node:18-alpine as build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .

RUN npm run build 

FROM nginx:alpine
COPY ./index.html /usr/share/nginx/html/index.html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]


# FROM nginx:alpine
# COPY ./src /usr/share/nginx/html
# EXPOSE 80