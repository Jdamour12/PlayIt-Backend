import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import cors from 'cors';
import connectDB from './config/connectDB.js';
import router from './routes/authRoutes.js';
import songRouter from './routes/songRoutes.js';

const PORT = process.env.PORT || 2000;

const app = express();
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// connect your database
connectDB();

app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true,
}))

app.use('/api/auth', router)
app.use('/api/songs', songRouter);

app.listen(PORT, () => console.log(`Server is running on Port ${PORT}`));