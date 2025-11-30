import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [hostname, setHostname] = useState("Detecting...");
  const [status, setStatus] = useState("INITIALIZING");
  const [time, setTime] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    // 1. Ambil Hostname/IP dari browser
    setHostname(window.location.host);

    // 2. Simulasi koneksi ke server
    setTimeout(() => {
      setStatus("ONLINE");
    }, 1500);

    // 3. Update jam real-time
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="container">
      <header className="header">
        <h1>
          HIMA TRPL <span className="highlight">/SYSADMIN</span>
        </h1>
        <p>Workshop Infrastructure & Deployment</p>
      </header>

      <main className="dashboard">
        <div className="card status-card">
          <h2>System Status</h2>
          <div
            className={`indicator ${status === "ONLINE" ? "green" : "orange"}`}
          >
            <span className="dot"></span> {status}
          </div>
        </div>

        <div className="card info-card">
          <h2>Network Info</h2>
          <p className="label">Access Point (You are here):</p>
          <code className="ip-address">http://{hostname}</code>
          <p className="subtext">
            Jika kamu melihat halaman ini dari HP-mu, berarti konfigurasi
            jaringan & firewall server berhasil!
          </p>
        </div>

        <div className="card time-card">
          <h2>Server Time</h2>
          <div className="clock">{time}</div>
        </div>
      </main>

      <footer className="footer">
        <p>Deployed via Local Network | Powered by React & Vite</p>
        <p>&copy; 2024 HIMA TRPL - Divisi Kominfo</p>
      </footer>
    </div>
  );
}

export default App;
