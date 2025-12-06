require('dotenv').config();
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const path = require('path');

// Initialize Express app
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));

// Serve static files from the frontend
app.use(express.static(path.join(__dirname, '../frontend')));

// API Routes (to be implemented)
app.get('/api/products', (req, res) => {
    // In a real app, this would fetch from a database
    const products = [
        {
            id: 1,
            name: 'Wireless Headphones',
            description: 'High-quality wireless headphones with noise cancellation and 30-hour battery life.',
            price: 99.99,
            image: 'https://via.placeholder.com/300x200?text=Wireless+Headphones',
            category: 'Electronics',
            stock: 50
        },
        {
            id: 2,
            name: 'Smartphone',
            description: 'Latest smartphone with advanced camera and long battery life.',
            price: 699.99,
            image: 'https://via.placeholder.com/300x200?text=Smartphone',
            category: 'Electronics',
            stock: 30
        },
        {
            id: 3,
            name: 'Laptop Backpack',
            description: 'Durable backpack with laptop compartment and USB charging port.',
            price: 49.99,
            image: 'https://via.placeholder.com/300x200?text=Laptop+Backpack',
            category: 'Accessories',
            stock: 100
        },
        {
            id: 4,
            name: 'Smart Watch',
            description: 'Feature-rich smartwatch with fitness tracking and notifications.',
            price: 199.99,
            image: 'https://via.placeholder.com/300x200?text=Smart+Watch',
            category: 'Wearables',
            stock: 40
        },
        {
            id: 5,
            name: 'Bluetooth Speaker',
            description: 'Portable Bluetooth speaker with 20W sound and waterproof design.',
            price: 79.99,
            image: 'https://via.placeholder.com/300x200?text=Bluetooth+Speaker',
            category: 'Audio',
            stock: 60
        },
        {
            id: 6,
            name: 'Gaming Mouse',
            description: 'High-precision gaming mouse with customizable RGB lighting.',
            price: 59.99,
            image: 'https://via.placeholder.com/300x200?text=Gaming+Mouse',
            category: 'Gaming',
            stock: 75
        }
    ];
    
    res.json(products);
});

// Serve the frontend for any other route
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ message: 'Something went wrong!', error: err.message });
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

module.exports = app;
