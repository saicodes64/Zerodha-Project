const axios = require('axios');
const { StockService } = require('../services/StockService');

module.exports.StockController = async (req, res) => {
    try{
      const { symbol } = req.params;
  
      const result = await StockService(symbol);
      res.json({date : result.latestDate, data : result.latestData });

} catch (error) {
    console.error("Error fetching intraday data:", error.message);
    res.status(500).json({ error: "Failed to fetch data" });
  }
}