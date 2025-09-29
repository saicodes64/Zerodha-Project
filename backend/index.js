const express = require('express');
require('dotenv').config();
const cors = require("cors")
const app = express();
const mongoose = require("mongoose")
const { HoldingsModel } = require('./model/HoldingsModel')
const { PositionModel} = require("./model/PositionModel")
const { OrdersModel } = require('./model/OrdersModel')
const isLoggedIn = require('./middlewares/isLoggedIn')
app.use(
  cors({
    // origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);
const authRoute = require('./routes/AuthRoute')
const bodyParser = require("body-parser");
const cookieParser = require('cookie-parser');
const axios = require('axios');
const {MONGO_URL, PORT} = process.env
app.use(express.json());
app.use('/', authRoute);
app.use(bodyParser.json());
app.use(cookieParser());


mongoose
  .connect(MONGO_URL)
  .then(() => console.log("MongoDB is  connected successfully"))
  .catch((err) => console.error(err));


app.get('/allHoldings', async(req,res)=>{
  let allHoldings = await HoldingsModel.find({});
  res.json(allHoldings)
})

app.get('/allPositions', async(req,res)=>{
  let allPositions = await PositionModel.find({});
  res.json(allPositions);
})

app.post('/newOrder', async(req,res)=>{
  let {name,qty,price,mode} = req.body;

  let ordered  = await OrdersModel.create({
    name, qty, price, mode
  })

  res.send("Order created!")
})

app.post('/logout', (req, res) => {
  res.clearCookie('token', { httpOnly: true});
  res.status(200).json({ message: "Logged out successfully", success: true });
});

app.get('/protected', isLoggedIn, async(req, res) => {
  res.json({ message: 'Welcome to the protected page' });
})

app.post('/intraday/:symbol', async (req, res) => {
  try {
    const { symbol } = req.params;

    const result = await axios.get(
      `https://www.alphavantage.co/query`,
      {
        params: {
          function: "TIME_SERIES_DAILY",
          symbol,
          apikey: process.env.API_KEY
        }
      }
    );

    const timeSeries = result.data["Time Series (Daily)"];
    const dates = Object.keys(timeSeries);
    const latestDate = dates[0];
    const latestData = timeSeries[latestDate];
    // console.log("Latest Trading Day:", latestDate, latestData);
  
    res.json({ date: latestDate, data: latestData });

  } catch (error) {
    console.error("Error fetching intraday data:", error.message);
    res.status(500).json({ error: "Failed to fetch data" });
  }
});

app.listen(PORT, () => {
  console.log(`http://localhost:${PORT}`);
});