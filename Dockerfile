FROM node:20-alpine

RUN apk add --no-cache build-base python3

WORKDIR /app

COPY package.json package-lock.json* ./
RUN npm install && npm install better-sqlite3

EXPOSE 3000

CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]
