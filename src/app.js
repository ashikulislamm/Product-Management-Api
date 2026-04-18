import express from 'express';
import cors from 'cors';
import { StatusCodes } from 'http-status-toolkit';
import { notFoundHandler, globalErrorHandler } from 'express-error-toolkit';

import productRoutes from './app/modules/product/product.routes.js';
import categoryRoutes from './app/modules/category/category.routes.js';
import errorHandler from './app/middlewares/errorHandler.js';

const app = express();

// cors and body parser
app.use(cors());
app.use(express.json());

// home route
app.get('/', (req, res) => {
  res.status(StatusCodes.OK).json({
    success: true,
    message: 'Server is running',
  });
});

// routes
app.use('/api/products', productRoutes);
app.use('/api/categories', categoryRoutes);

// not found handler and global error handler
app.use(errorHandler);
app.use(notFoundHandler);
app.use(globalErrorHandler);

export default app;
