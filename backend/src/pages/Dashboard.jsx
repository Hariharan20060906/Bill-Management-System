import { useEffect, useState } from "react";
import { getBills } from "../services/billService";

function Dashboard() {
  const [bills, setBills] = useState([]);

  useEffect(() => {
    getBills()
      .then((res) => {
        setBills(res.data);
      })
      .catch((err) => {
        console.error(err);
      });
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Expense Tracker Dashboard</h1>

      <h2>All Bills</h2>

      {bills.length === 0 ? (
        <p>No bills found</p>
      ) : (
        bills.map((bill) => (
          <div
            key={bill.id}
            style={{
              border: "1px solid #ccc",
              padding: "10px",
              marginBottom: "10px",
              borderRadius: "8px",
            }}
          >
            <h3>{bill.storeName}</h3>
            <p>Total Amount: ₹{bill.totalAmount}</p>
            <p>Date: {bill.billDate}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default Dashboard;