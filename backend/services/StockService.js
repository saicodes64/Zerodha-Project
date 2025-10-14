const axios = require('axios');

module.exports.StockService = async (symbol) => {
  try {
    const result = await axios.get(`https://www.alphavantage.co/query`, {
      params: {
        function: 'TIME_SERIES_DAILY',
        symbol,
        apikey: process.env.API_KEY,
      },
    });

    const timeSeries = result.data['Time Series (Daily)'];
    const dates = Object.keys(timeSeries);
    const latestDate = dates[0];
    const latestData = timeSeries[latestDate];

    return { latestDate, latestData };
  } catch (error) {
    console.error('Error fetching intraday data:', error.message);
    res.status(500).json({ error: 'Failed to fetch data' });
  }
};
