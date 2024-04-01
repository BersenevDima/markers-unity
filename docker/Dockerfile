FROM nginx:alpine as base

FROM node:node:20.12.0 as build
WORKDIR /src
COPY . .
RUN npm install --legacy-peer-deps
RUN npm run build:test

FROM base as final
COPY --from=build /docker/markers-unity.conf /etc/nginx/conf.d/markers-unity.conf
COPY --from=build /dist /usr/share/nginx/html
