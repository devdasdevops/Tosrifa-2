# -----------------------------
# 1️⃣ Build Stage
# -----------------------------
FROM node:20-alpine AS build

# Set working directory
WORKDIR /app

# Copy only package files first (better caching)
COPY package*.json ./

# Install dependencies cleanly
RUN npm ci

# Copy all project files
COPY . .

# Build the Vite app
RUN npm run build


# -----------------------------
# 2️⃣ Production Stage
# -----------------------------
FROM nginx:stable-alpine

# Remove default nginx static files
RUN rm -rf /usr/share/nginx/html/*

# Copy built files from build stage
COPY --from=build /app/dist /usr/share/nginx/html

# Expose port 80
EXPOSE 80

# Start nginx
CMD ["nginx", "-g", "daemon off;"]
