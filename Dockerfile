# Use the official NestJS image as the base image
FROM node:14-alpine AS builder

# Set the working directory
WORKDIR /app

# Copy the package.json and package-lock.json files
COPY package*.json ./

# Install the dependencies
RUN npm install

# Copy the rest of the application code
COPY . .

# Build the application
RUN npm run build

# Use the official Node.js image as the base image for the final image
FROM node:14-alpine

# Set the working directory
WORKDIR /app

# Copy the built application from the builder stage
COPY --from=builder /app/dist ./dist

# Copy the node_modules from the builder stage
COPY --from=builder /app/node_modules ./node_modules

# Copy the .env file
COPY .env .env

# Expose the application port
EXPOSE 3000

# Start the application
CMD ["node", "dist/main"]
