import express from 'express';
import cors from 'cors';
import "dotenv/config";
import connectDB from './configs/db.js';
import userRouter from './routes/userRoutes.js';

const app = express();
const PORT = process.env.PORT || 3000;

//Database connection
await connectDB()

app.use(express.json());
app.use(cors());


// m3IYfRVUx7RRPYYo : anika
app.get('/', (req, res) => {
  res.send('Resume Builder Server is running');
});
app.use('/api/users', userRouter)

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});