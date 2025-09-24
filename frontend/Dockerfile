# Use official Node.js LTS
FROM node:20-alpine AS base

WORKDIR /app

# Install dependencies
COPY package*.json ./
RUN npm ci

# Copy the rest of the app
COPY . .

# Build the Next.js app
RUN npm run build

# Production image
FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production

# Copy only necessary files for running
COPY --from=base /app/package*.json ./
RUN npm ci --omit=dev

# Next output
COPY --from=base /app/.next ./.next
COPY --from=base /app/public ./public

# Expose port
EXPOSE 3000

ENV PORT=3000

CMD ["npm", "start"]
