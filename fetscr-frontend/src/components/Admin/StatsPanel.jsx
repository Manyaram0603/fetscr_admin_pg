//StatsPanel.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import "./StatsPanel.css";

export default function StatsPanel() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    const fetchStats = async () => {
      const token = localStorage.getItem("fetscr_token");
      try {
        const res = await axios.get("http://localhost:5000/admin/stats", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setStats(res.data);
      } catch (err) {
        console.error("Failed to fetch stats:", err);
      }
    };
    fetchStats();
  }, []);

  if (!stats)
    return (
      <div className="stats-panel loading">
        <p>Loading dashboard...</p>
      </div>
    );

  return (
    <div className="stats-panel">
      <h2 className="stats-title">Admin Dashboard</h2>
      <div className="stats-grid">
        <div className="stat-card users">
          <h3>Total Users</h3>
          <p>{stats.totalUsers}</p>
        </div>
        <div className="stat-card queries">
          <h3>Total Queries</h3>
          <p>{stats.totalQueries}</p>
        </div>
        <div className="stat-card revenue">
          <h3>Total Revenue</h3>
          <p>₹{stats.totalRevenue}</p>
        </div>
      </div>
    </div>
  );
}
