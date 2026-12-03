import express from "express";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();
import helmet from "helmet";
import morgan from 'morgan';
import connectDB from './src/utils/db.js';

const app = express();
const PORT = process.env.PORT || 5000;

connectDB();

// middleware
app.use(helmet());

app.use(cors(
    {
        origin: process.env.FRONTEND_URL || 'http://localhost:3000',
        credentials: true,
    }
));
app.use(morgan("dev"));
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));


// health check endpoint
app.get("/api/health", (req, res) => {
    res.json(
        {
            status: "ok",
            timestamp: new Date().toISOString(),
            message: 'Healthcare API is running',
        }
    )
});

// Handle 404 - catch all for undefined routes
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found"
    });
});


// start server

app.listen(PORT,()=>{
    console.log(`Server running on port ${PORT}`);
    console.log(`Environment: ${process.env.NODE_ENV||'development'}`);
})

export default app;
