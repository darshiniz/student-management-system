# Use Node.js base image
FROM node:18

# Set working directory
WORKDIR /app

# Copy package.json and install dependencies
COPY package.json package-lock.json ./
RUN npm install

# Copy full project to container
COPY . .

# Build frontend
WORKDIR /app/frontend
RUN npm install
RUN npm run build

# Move frontend build to backend's public directory
WORKDIR /app
RUN mv frontend/build backend/public

# Expose port
EXPOSE 5000

# Start the backend server
CMD ["node", "backend/server.js"]
