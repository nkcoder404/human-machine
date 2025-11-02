#!/bin/bash

# Start the development environment for the Twilio AMD Next.js application

# Set up environment variables
export $(grep -v '^#' .env | xargs)

# Start the backend Python service
echo "Starting Python service..."
cd python-service
docker build -t twilio-amd-python-service .
docker run -d --name twilio-amd-python-service -p 5000:5000 twilio-amd-python-service

# Start the Next.js application
echo "Starting Next.js application..."
cd ../
npm install
npm run dev &

# Start the database using Docker Compose
echo "Starting database..."
docker-compose up -d

echo "Development environment is up and running!"