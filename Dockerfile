# Use Node base image
FROM node:18

# Set working directory
WORKDIR /app

# Copy files
COPY package*.json ./
RUN npm install

COPY . .

# Build (if needed - currently using generic server.js)
# RUN npm run build

# Expose port
EXPOSE 8080

# Set production environment
ENV NODE_ENV=production

# Start app
CMD ["node", "server.js"]
