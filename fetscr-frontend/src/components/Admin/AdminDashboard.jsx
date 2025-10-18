//AdminDashboard.jsx
import React, { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import AdminNavbar from "./AdminNavbar";
import UsersTable from "./UsersTable";
import PaymentsTable from "./PaymentsTable";
import QueriesTable from "./QueriesTable";
import StatsPanel from "./StatsPanel";

export default function AdminDashboard() {
  return (
    <div className="admin-dashboard">
      <AdminNavbar />
      <div className="admin-content">
        <Routes>
          <Route path="/" element={<Navigate to="stats" replace />} />
          <Route path="stats" element={<StatsPanel />} />
          <Route path="users" element={<UsersTable />} />
          <Route path="payments" element={<PaymentsTable />} />
          <Route path="queries" element={<QueriesTable />} />
        </Routes>
      </div>
    </div>
  );
}
