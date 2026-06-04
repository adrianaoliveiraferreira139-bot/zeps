FROM node:18-bullseye-slim

# Create app directory
WORKDIR /usr/src/app

# Install dependencies
COPY server/package*.json ./
RUN npm ci --production

# Copy server sources
COPY server/ .

# Expose port
ENV PORT=3001
EXPOSE 3001

# Start server
CMD ["node", "index.js"]
