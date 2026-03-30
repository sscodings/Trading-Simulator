const express = require("express");
const router = express.Router();

const { buy,sell,getPortfolio } = require("../services/tradingEngine");

router.post("/buy",(req,res)=>{
    const {amount} = req.body;
    const result = buy(amount);
    res.json(result);
});

router.post("/sell",(req,res)=>{
    const {amount} = req.body;
    const result = sell(amount);
    res.json(result);
});

router.get("/portfolio",(req,res)=>{
    res.json(getPortfolio());
})

module.exports = router;