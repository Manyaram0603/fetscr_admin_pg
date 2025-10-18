import React, { useEffect, useState } from "react";
import axios from "axios";
import "./PaymentsTable.css";

const SERVER = "http://localhost:5000";

const PaymentsTable = () => {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPayments = async () => {
      try {
        const token = localStorage.getItem("fetscr_token");
        const res = await axios.get(`${SERVER}/admin/payments`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (res.data.success) setPayments(res.data.payments);
      } catch (err) {
        console.error("Error fetching payments:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchPayments();
  }, []);

  if (loading) return <p className="loading-text">Loading payments...</p>;

  return (
    <div className="payments-table-container">
      <h2 className="table-title">Payments</h2>
      <div className="table-wrapper">
        <table className="payments-table">
          <thead>
            <tr>
              <th>User</th>
              <th>Plan</th>
              <th>Amount</th>
              <th>Platform</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {payments.length > 0 ? (
              payments.map((p) => (
                <tr key={p.id}>
                  <td>
                    {p.user_name} <br /> <small>{p.user_email}</small>
                  </td>
                  <td>{p.plan}</td>
                  <td>₹{p.amount}</td>
                  <td>{p.platform}</td>
                  <td>{new Date(p.created_at).toLocaleString()}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" style={{ textAlign: "center" }}>
                  No payments found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PaymentsTable;
