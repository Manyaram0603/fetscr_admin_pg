import React, { useEffect, useState } from "react";
import axios from "axios";
import "./QueriesTable.css";

const SERVER = "http://localhost:5000";

const QueriesTable = () => {
  const [queries, setQueries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchQueries = async () => {
      try {
        const token = localStorage.getItem("fetscr_token");
        const res = await axios.get(`${SERVER}/admin/queries`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (res.data.success) setQueries(res.data.queries);
      } catch (err) {
        console.error("Error fetching queries:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchQueries();
  }, []);

  if (loading) return <p className="loading-text">Loading queries...</p>;

  return (
    <div className="queries-table-container">
      <h2 className="table-title">User Queries</h2>
      <div className="table-wrapper">
        <table className="queries-table">
          <thead>
            <tr>
              <th>User</th>
              <th>Query</th>
              <th>Result Count</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {queries.length > 0 ? (
              queries.map((q) => (
                <tr key={q.id}>
                  <td>
                    {q.user_name} <br /> <small>{q.user_email}</small>
                  </td>
                  <td>{q.query}</td>
                  <td>{q.result_count}</td>
                  <td>{new Date(q.created_at).toLocaleString()}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" style={{ textAlign: "center" }}>
                  No queries found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default QueriesTable;
