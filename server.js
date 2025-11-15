import express from 'express';
import cors from 'cors';
import "dotenv/config";
import connectDB from './configs/db.js';

const app = express();
const PORT = process.env.PORT || 3000;

//Database connection
await connectDB()

app.use(express.json());
app.use(cors());


// m3IYfRVUx7RRPYYo : anika
//mongodb+srv://anika:m3IYfRVUx7RRPYYo@cluster0.ctqqt0k.mongodb.net
app.get('/', (req, res) => {
  res.send('Resume Builder Server is running');
});
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});