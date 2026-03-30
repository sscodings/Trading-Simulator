const express = require("express");
const router = express.Router();

const { candles } = require("../services/candleEngine");

router.get("/",(req,res)=>{
    res.json(candles)
});

module.exports = router;