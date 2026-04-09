#!/bin/bash

# COMP3133 Assignment 2 - Employee Management System Setup Guide
#
# This script helps set up and run the full-stack application
# Run this from the Assignment2 directory

echo "======================================"
echo "Employee Management System Setup"
echo "======================================"
echo ""

# Check prerequisites
echo "Checking prerequisites..."
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 14+"
    exit 1
fi

if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install npm"
    exit 1
fi

echo "✅ Node.js and npm found"
echo ""

# Setup Backend
echo "======================================"
echo "Setting up Backend..."
echo "======================================"
cd backend

if [ ! -f .env ]; then
    echo "Creating .env file from .env.example..."
    cp .env.example .env
    echo "⚠️  Please update backend/.env with your MongoDB URI and JWT_SECRET"
fi

echo "Installing backend dependencies..."
npm install

echo ""
echo "✅ Backend setup complete!"
echo ""

# Setup Frontend
echo "======================================"
echo "Setting up Frontend..."
echo "======================================"
cd ../frontend

echo "Installing frontend dependencies..."
npm install

echo ""
echo "✅ Frontend setup complete!"
echo ""

# Summary
echo "======================================"
echo "Setup Complete! 🎉"
echo "======================================"
echo ""
echo "To run the application:"
echo ""
echo "1. Start MongoDB (if running locally):"
echo "   mongod"
echo ""
echo "2. Open Terminal 1 and run Backend:"
echo "   cd backend"
echo "   npm run dev"
echo "   (Backend will run at http://localhost:4000)"
echo ""
echo "3. Open Terminal 2 and run Frontend:"
echo "   cd frontend"
echo "   npm start"
echo "   (Frontend will run at http://localhost:4200)"
echo ""
echo "4. Open http://localhost:4200 in your browser"
echo ""
echo "5. Sign up for a new account or login"
echo ""
echo "======================================"
echo "Documentation:"
echo "======================================"
echo "Main README:  README.md"
echo "Backend:      backend/README.md"
echo "Frontend:     frontend/README.md"
echo ""
echo "Happy coding! 🚀"
