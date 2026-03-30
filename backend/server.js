const express = require("express");
const app = express();
const candleRoutes = require("./routes/candleRoutes");
const tradeRoutes = require("./routes/tradeRoutes");
const cors = require("cors");
app.use(express.json());

app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}));

app.use("/api/candles",candleRoutes);
app.use("/api/trade",tradeRoutes);
app.listen(3000);