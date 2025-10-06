// import express from 'express';
// import mongoose from 'mongoose';
// import cors from 'cors';
// import dotenv from 'dotenv';

// import productRoutes from './routes/ProductRoute.js';
// import orderRoutes from './routes/OrderRoute.js';
// import cartRoutes from './routes/CartRoute.js';

// dotenv.config();

// const app = express();

// app.use(cors());

// app.use(express.json());

// app.use('/cart', cartRoutes);
// app.use('/products', productRoutes);
// app.use('/orders', orderRoutes);

// const connectDB = async () => {
//   try {
//     await mongoose.connect(process.env.Mongo_URI);
//     console.log('Database is connected!');
//   } catch (error) {
//     console.error('Failed to connect with DB...', error);
//   }
// };

// app.get('/', (req, res) => {
//   res.send('Backend is running');
//   connectDB();
// });

// const PORT = 5001;
// app.listen(PORT, () => {
//   connectDB();
//   console.log(`Server running on port ${PORT}`);
// });


// /api/server.js
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';

import productRoutes from '../../routes/ProductRoute.js';
import orderRoutes from '../../routes/OrderRoute.js';
import cartRoutes from '../../routes/CartRoute.js';

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/cart', cartRoutes);
app.use('/products', productRoutes);
app.use('/orders', orderRoutes);

// DB Connection (ensure it's only called once)
let isConnected = false;
const connectDB = async () => {
  if (isConnected) return;
  try {
    await mongoose.connect(process.env.Mongo_URI);
    isConnected = true;
    console.log('Database connected');
  } catch (error) {
    console.error('DB connection failed:', error);
  }
};

// Export as Vercel handler
export default async function handler(req, res) {
  await connectDB();
  app(req, res); // Let Express handle the request
}
