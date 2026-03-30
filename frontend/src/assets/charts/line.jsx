import { useEffect, useRef } from "react";
import { createChart, CandlestickSeries, CrosshairMode } from "lightweight-charts";

export default function CandleChart() {
  const chartContainerRef = useRef();

  useEffect(() => {
    const chart = createChart(chartContainerRef.current, {
      width: chartContainerRef.current.clientWidth,
      height: 600,

      layout: {
        background: { color: "#0f172a" },
        textColor: "#e5e7eb",
        fontSize: 12,
      },

      grid: {
        vertLines: { color: "rgba(255,255,255,0.05)" },
        horzLines: { color: "rgba(255,255,255,0.05)" },
      },

      crosshair: {
        mode: CrosshairMode.Normal,
      },

      rightPriceScale: {
        borderColor: "rgba(255,255,255,0.1)",
      },

      timeScale: {
        borderColor: "rgba(255,255,255,0.1)",
        timeVisible: true,
        secondsVisible: true,
      },
    });

    const candleSeries = chart.addSeries(CandlestickSeries, {
      upColor: "#22c55e",
      downColor: "#ef4444",
      borderVisible: false,
      wickUpColor: "#22c55e",
      wickDownColor: "#ef4444",
    });

    const fetchData = async () => {
      const res = await fetch("http://localhost:3000/api/candles");
      const data = await res.json();

      const formatted = data.map(c => ({
        time: Math.floor(c.time / 1000),
        open: c.open,
        high: c.high,
        low: c.low,
        close: c.close
      }));

      candleSeries.setData(formatted);
    };

    fetchData();

    const interval = setInterval(fetchData, 5000);


    const handleResize = () => {
      chart.applyOptions({
        width: chartContainerRef.current.clientWidth
      });
    };

    window.addEventListener("resize", handleResize);

    return () => {
      clearInterval(interval);
      window.removeEventListener("resize", handleResize);
      chart.remove();
    };
  }, []);

  return (
    <div
      style={{
        background: "#020617",
        padding: "20px",
        borderRadius: "16px",
        boxShadow: "0 10px 40px rgba(0,0,0,0.6)",
      }}
    >
      <h2
        style={{
          color: "white",
          marginBottom: "10px",
          fontSize: "18px",
        }}
      >
        📈 Live Market Chart
      </h2>

      <div
        ref={chartContainerRef}
        style={{
          width: "100%",
          height: "600px",
          borderRadius: "12px",
          overflow: "hidden",
        }}
      />
    </div>
  );
}