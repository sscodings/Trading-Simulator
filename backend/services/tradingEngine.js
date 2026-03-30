const express = require("express");
const { candles } = require("./candleEngine");

let user = {
    balance:10000,
    holdings:0
};

const getCurrentPrice = () =>{
    if(candles.length==0){
        return null;
    }
    return candles[candles.length-1].close;
}

const buy = (amount)=>{
    const price = getCurrentPrice();
    if(!price){
        return {error:"No price available"};
        
    }

    const cost = price*amount;
    if(user.balance<cost){
        return {error:"Not enough balance"};
    }

    user.balance -= cost;
    user.holdings += amount;

    return{
        message:"Buying successful",
        balance:user.balance,
        holdings:user.holdings
    };
};

const sell = (amount)=>{
    const price = getCurrentPrice();
    if(!price){
        return {error:"No price available"};
    }

    if(user.holdings<amount){
        return {error:"not enough holdings"};
    }
    const revenue = amount*price;

    user.balance += revenue;
    user.holdings -= amount;

    return{
        message:"sale successful",
        balance:user.balance,
        holdings:user.holdings,
    }

}

const getPortfolio = ()=>{
    const price = getCurrentPrice();

    return {
        balance:user.balance,
        holding:user.holdings,
        currentPrice:price,
        totalValue: user.balance + (user.holdings*price || 0)
    }
}

module.exports = {
    buy,
    sell,
    getPortfolio
}

