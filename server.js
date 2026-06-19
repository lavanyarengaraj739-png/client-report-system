const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const connectDB = require('./config/db');
const User = require('./models/User');
const bcrypt = require('bcryptjs');

// Routes
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const reportRoutes = require('./routes/reportRoutes');

dotenv.config();

// Connect to database
connectDB();

// Ensure uploads folder exists
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)){
    fs.mkdirSync(uploadsDir);
}

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/reports', reportRoutes);

// Seed default Admin and Client
const seedDefaults = async () => {
  try {
    const adminExists = await User.findOne({ email: 'admin@gmail.com' });
    if (!adminExists) {
      await User.create({
        name: 'Admin User',
        email: 'admin@gmail.com',
        password: 'admin',
        role: 'admin'
      });
      console.log('Default Admin created: admin@gmail.com / admin');
    }

    const clientExists = await User.findOne({ email: 'client@gmail.com' });
    if (!clientExists) {
      await User.create({
        name: 'Client User',
        email: 'client@gmail.com',
        password: 'client',
        role: 'client'
      });
      console.log('Default Client created: client@gmail.com / client');
    }
  } catch (error) {
    console.error('Error seeding defaults:', error);
  }
};

seedDefaults();

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
// Trigger restart 2
