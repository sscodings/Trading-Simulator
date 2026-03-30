import React from "react";
import { useState,useEffect } from "react";

export default function TradingPanel(){
    const [amount,setAmount] = useState(0);
    const [portfolio,setPortfolio] = useState(null);

    const fetchPortfolio = async()=>{
        const res = await fetch("http://localhost:3000/api/trade/portfolio");
        const data = await res.json();
        setPortfolio(data);
    }

    useEffect(()=>{
        fetchPortfolio();

        const interval = setInterval(fetchPortfolio,3000);
        return ()=>clearInterval(interval);
    },[]);

    const handleBuy = async()=>{
        await fetch("http://localhost:3000/api/trade/buy",{
            method:"POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({amount:Number(amount)})
        });

        fetchPortfolio();
    };

    const handleSell = async()=>{
        await fetch("http://localhost:3000/api/trade/sell",{
            method:"POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({amount:Number(amount)})
        });

        fetchPortfolio();
    }

    if(!portfolio){
        return <p>Loading....</p>
    }

    return (
        <div
            style={{
            background: "#111827",
            padding: "20px",
            borderRadius: "16px",
            color: "white",
            width: "1600px",
            boxShadow: "0 10px 25px rgba(0,0,0,0.5)",
            fontFamily: "sans-serif"
            }}
        >
            <h2 style={{ marginBottom: "15px", fontSize: "22px" }}>
            💰 Trading Panel
            </h2>

            {/* Portfolio Info */}
            <div style={{ marginBottom: "15px", lineHeight: "1.8" }}>
            <p>💳 Balance: <b>₹{portfolio.balance.toFixed(2)}</b></p>
            <p>📦 Holdings: <b>{portfolio.holdings}</b></p>
            <p>📊 Price: <b>₹{portfolio.currentPrice?.toFixed(2)}</b></p>
            <p>📈 Total Value: <b>₹{portfolio.totalValue.toFixed(2)}</b></p>
            </div>

            {/* Input */}
            <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Enter amount"
            style={{
                width: "100%",
                padding: "10px",
                borderRadius: "8px",
                border: "none",
                outline: "none",
                marginBottom: "15px",
                background: "#1f2933",
                color: "white"
            }}
            />

            {/* Buttons */}
            <div style={{ display: "flex", gap: "10px" }}>
            <button
                onClick={handleBuy}
                style={{
                flex: 1,
                padding: "10px",
                borderRadius: "8px",
                border: "none",
                background: "#22c55e",
                color: "white",
                fontWeight: "bold",
                cursor: "pointer"
                }}
            >
                Buy
            </button>

            <button
                onClick={handleSell}
                style={{
                flex: 1,
                padding: "10px",
                borderRadius: "8px",
                border: "none",
                background: "#ef4444",
                color: "white",
                fontWeight: "bold",
                cursor: "pointer"
                }}
            >
                Sell
            </button>
            </div>
        </div>
    );
}