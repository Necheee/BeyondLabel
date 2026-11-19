import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { ENV } from './config/env.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';
import spaceRoutes from './routes/spaceRoutes.js';
import categoryRoutes from './routes/categoryRoutes.js';
import articleRoutes from './routes/articleRoutes.js';

const app = express();

// Security Middlewares
app.use(helmet());
app.use(
  cors({
    origin: ENV.CLIENT_URL,
    credentials: true,
  })
);

// Body Parsing Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Core Healthcheck Route
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    data: {
      name: 'Beyond Labels API',
      status: 'operational',
      environment: ENV.NODE_ENV,
      timestamp: new Date().toISOString(),
    },
    message: 'Beyond Labels API service is running smoothly',
  });
});

// Root API information endpoint
app.get('/api', (req, res) => {
  res.status(200).json({
    success: true,
    data: {
      name: 'Beyond Labels REST API',
      version: '1.0.0',
      description: 'Educational and support platform API',
      documentation: '/docs',
    },
  });
});

// Content & Spaces Routes
app.use('/api/spaces', spaceRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/articles', articleRoutes);

// Fallback 404 & Centralized Error Handlers
app.use(notFoundHandler);
app.use(errorHandler);

// Server Listener
if (process.env.NODE_ENV !== 'test') {
  app.listen(ENV.PORT, () => {
    console.log(`[Beyond Labels Server] Running on http://localhost:${ENV.PORT} in ${ENV.NODE_ENV} mode`);
  });
}

export default app;
