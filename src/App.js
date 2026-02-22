import React, { useEffect, useState } from "react";
import { db } from "./firebase";
import { ref, onValue, set } from "firebase/database";
import "./App.css";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
} from "chart.js";

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement);

function App() {
  const [temperature, setTemperature] = useState(0);
  const [status, setStatus] = useState("NORMAL");
  const [threshold, setThreshold] = useState(30);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const dataRef = ref(db, "iot-system");
    onValue(dataRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        setTemperature(data.temperature);
        setStatus(data.status);
        setThreshold(data.threshold);

        setHistory((prev) => {
          const updated = [...prev, data.temperature];
          if (updated.length > 20) updated.shift();
          return updated;
        });
      }
    });
  }, []);

  const toggleLED = () => {
    set(ref(db, "iot-system/led"), "TOGGLE");
  };

  const data = {
    labels: history.map((_, i) => i + 1),
    datasets: [
      {
        label: "Temperature (°C)",
        data: history,
        borderColor: "#4a90e2",
        tension: 0.4,
      },
    ],
  };

  return (
    <div className="container">
      <h1>🌍 Global IoT Monitoring System</h1>

      <div className="card">
        <h2>Current Temperature</h2>
        <p className="temp">{temperature} °C</p>
      </div>

      <div className={`status ${status === "HIGH TEMP" ? "danger" : "normal"}`}>
        {status}
      </div>

      <div className="card">
        <Line data={data} />
      </div>

      <button className="unique-btn" onClick={toggleLED}>
        Trigger Device
      </button>
    </div>
  );
}

export default App;