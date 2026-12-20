FROM node:20-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm install

ARG REACT_APP_DEV_API_URL=http://localhost:3001
ARG REACT_APP_PROD_API_URL=http://localhost:3002
ENV REACT_APP_DEV_API_URL=$REACT_APP_DEV_API_URL \
    REACT_APP_PROD_API_URL=$REACT_APP_PROD_API_URL

COPY . .
ENV DISABLE_ESLINT_PLUGIN=true
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/build /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
