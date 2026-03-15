import express, { Express } from 'express';
import cardRoutes from './routes/cards.ts';
import userRoutes from './routes/users.ts';
import columnRoutes from './routes/columns.ts';

const app: Express = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  next();
});

// Routes
app.use('/api/cards', cardRoutes);
app.use('/api/users', userRoutes);
app.use('/api/columns', columnRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ success: true, message: 'API is running' });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ success: false, error: 'Route not found' });
});


app.listen(PORT, () => {
    console.log(`Server is up and running.`);
});

export default app;
