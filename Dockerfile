# Base stage for dependencies
FROM node:22-alpine AS base
WORKDIR /app
COPY package*.json ./
RUN npm install

# Development stage
FROM base AS development
COPY nodemon.json ./
COPY . .
CMD ["npm", "run", "start:dev"]

# Production stage
FROM base AS production
COPY . .
RUN npm run build
CMD ["node", "dist/main.js"]