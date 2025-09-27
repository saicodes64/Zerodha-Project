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
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);
const authRoute = require('./routes/AuthRoute')
const bodyParser = require("body-parser");
const cookieParser = require('cookie-parser');
const {MONGO_URL, PORT} = process.env
app.use(express.json());
app.use('/', authRoute);
app.use(bodyParser.json());
app.use(cookieParser());


mongoose
  .connect(MONGO_URL)
  .then(() => console.log("MongoDB is  connected successfully"))
  .catch((err) => console.error(err));




// temp for adding the data into the db
// app.get('/addholdings', async(req,res) => {
//   let tempHoldings = [
//     {
//       product: "CNC",
//       name: "EVEREADY",
//       qty: 2,
//       avg: 316.27,
//       price: 312.35,
//       net: "+0.58%",
//       day: "-1.24%",
//       isLoss: true,
//     },
//     {
//       product: "CNC",
//       name: "JUBLFOOD",
//       qty: 1,
//       avg: 3124.75,
//       price: 3082.65,
//       net: "+10.04%",
//       day: "-1.35%",
//       isLoss: true,
//     },
//   ];

// tempHoldings.forEach((it) => {
//   let newHolding = new PositionModel({
//     product: it.product,
//       name: it.name,
//       qty: it.qty,
//       avg: it.avg,
//       price: it.price,
//       net: it.net,
//       day: it.day,
//       isLoss: it.isLoss,
//   })

//   newHolding.save();
// });
//  res.send("Done!")
// })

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

app.get('/protected', isLoggedIn, (req, res) => {
  res.json({ message: 'Welcome to the protected page' });
})

app.listen(PORT, () => {
  console.log(`http://localhost:${PORT}`);
});