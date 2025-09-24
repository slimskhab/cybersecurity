# Use official Node.js LTS
FROM node:20-alpine

# Set working directory
WORKDIR /app

# Install dependencies separately for better caching
COPY package*.json ./
RUN npm ci --only=production

# Copy source
COPY src ./src

# Expose backend port
EXPOSE 4000

# Environment defaults (can be overridden by Compose)
ENV NODE_ENV=production \
    PORT=4000

# Start the server
CMD ["node", "src/index.js"]
