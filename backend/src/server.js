import 'dotenv/config';
import express from 'express';
import morgan from 'morgan';
import cors from 'cors';

import { connectDB } from './db.js';
import contactRoutes from './routes/contact.routes.js';
import userRoutes from './routes/user.routes.js';
import authRoutes from './routes/auth.routes.js';

const app = express();

// middlewares
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// root message for 2.a
app.get('/', (_req, res) => {
  res.json({ message: 'Welcome to My Portfolio application.' });
});

// mount REST APIs
app.use('/api/auth', authRoutes);        // login → returns JWT
app.use('/api/contacts', contactRoutes); // contacts (GET/DELETE protected)
app.use('/api/users', userRoutes);       // users (GET/DELETE protected if you need)

// start
const PORT = process.env.PORT || 3000;
const uri = process.env.MONGODB_URI;

connectDB(uri)
  .then(() =>
    app.listen(PORT, () =>
      console.log(`Server running at http://localhost:${PORT}`)
    )
  )
  .catch(err => {
    console.error('Mongo connection failed:', err.message);
    process.exit(1);
  });
