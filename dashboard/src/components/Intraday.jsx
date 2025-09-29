import React, { useState } from "react";
import axios from "axios";

function Intraday() {
  const [selectedStock, setSelectedStock] = useState(null);
  const [stockData, setStockData] = useState(null);
  const [loading, setLoading] = useState(false);

  const stocks = ["IBM", "TSLA", "AAPL"]; // example stock symbols

  const fetchStockData = async (symbol) => {
    setSelectedStock(symbol);
    setLoading(true);
    try {
      const res = await axios.post(`http://localhost:3000/intraday/${symbol}`);
      setStockData(res.data.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
    setLoading(false);
  };

  return (
    <div className="p-6 max-w-lg mx-auto">
      <h2 className="text-2xl font-bold mb-6 text-center">📊 Stocks Watchlist</h2>

      {/* Stock Buttons */}
      <div className="flex gap-4 justify-center">
        {stocks.map((stock) => (
          <button
            key={stock}
            className={`px-4 py-2 rounded font-medium transition 
              ${
                selectedStock === stock
                  ? "bg-blue-700 text-white"
                  : "bg-blue-500 hover:bg-blue-600 text-white"
              }`}
            onClick={() => fetchStockData(stock)}
          >
            {stock}
          </button>
        ))}
      </div>

      {/* Loading */}
      {loading && <p className="mt-6 text-center">⏳ Loading {selectedStock} data...</p>}

      {/* Stock Data Card */}
      {stockData && !loading && (
        <div className="mt-8 p-6 border rounded-lg shadow bg-white">
          <h3 className="text-xl font-semibold mb-4 text-gray-800">
            {selectedStock} - Latest Data
          </h3>

          <div className="grid grid-cols-2 gap-4 text-gray-700">
            <div>
              <p className="font-medium">Open 🔓</p>
              <p className="text-lg">{stockData["1. open"]}</p>
            </div>
            <div>
              <p className="font-medium">High 📈</p>
              <p className="text-lg">{stockData["2. high"]}</p>
            </div>
            <div>
              <p className="font-medium">Low 📉</p>
              <p className="text-lg">{stockData["3. low"]}</p>
            </div>
            <div>
              <p className="font-medium">Close 🔒</p>
              <p className="text-lg">{stockData["4. close"]}</p>
            </div>
            <div className="col-span-2">
              <p className="font-medium">Volume 🔊</p>
              <p className="text-lg">{stockData["5. volume"]}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Intraday;