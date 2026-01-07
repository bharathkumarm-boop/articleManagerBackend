require('dotenv').config();
const express = require('express');
const app = express();
const cors = require('cors');
const articleRoute = require('./routes/articleRoutes');
const connectDB = require('./config/db');

app.use(cors());
app.use(express.json());

app.use('/api',articleRoute);
app.get("/", (req, res) => {
  res.send("API is running...");
})
const PORT = process.env.PORT || 5000;  
connectDB();

app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
});

