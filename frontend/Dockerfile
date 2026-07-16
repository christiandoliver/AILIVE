FROM node:20-alpine
WORKDIR /app
COPY package.json next.config.js ./
RUN npm install
COPY app ./app
COPY public ./public
COPY styles ./styles
EXPOSE 3000
CMD ["npm", "run", "dev"]
