const { getNextPrice } = require("./priceEngine");

let ticks = [];

setInterval(()=>{
    const price = getNextPrice();
    ticks.push(price);
},1000);

const candles = [];

setInterval(()=>{
    if(ticks.length===0){
        return;
    }

    const open = ticks[0];
    const close = ticks[ticks.length-1];
    const high = Math.max(...ticks);
    const low = Math.min(...ticks);

    const candle = {open,high,low,close,time:Date.now()};

    candles.push(candle)


    ticks = [];
},5000);

module.exports = {
    candles
}

