# ====== FASE 1: BUILD ======
FROM node:22-alpine AS builder

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci --legacy-peer-deps

COPY . .
RUN npm run build -- --configuration production

# ====== FASE 2: SERVE ======
FROM nginx:alpine

RUN apk add --no-cache gettext

COPY --from=builder /app/dist/hackaton-fe/browser /usr/share/nginx/html

COPY nginx.conf /etc/nginx/templates/default.conf.template

EXPOSE 80

CMD ["/bin/sh", "-c", "envsubst '${BACKEND_URL}' < /etc/nginx/templates/default.conf.template > /etc/nginx/conf.d/default.conf && nginx -g 'daemon off;'"]


#docker build -t luci4sanchez2007/hackathon-frontend:latest .
#docker push luci4sanchez2007/hackathon-frontend:latest