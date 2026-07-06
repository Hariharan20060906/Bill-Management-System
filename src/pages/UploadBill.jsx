import { useState } from "react";
import { createBill } from "../services/billService";

function UploadBill() {
  const [storeName, setStoreName] = useState("");
  const [totalAmount, setTotalAmount] = useState("");
  const [billDate, setBillDate] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const bill = {
      storeName,
      totalAmount,
      billDate,
    };

    try {
      await createBill(bill);

      alert("Bill Saved Successfully");

      setStoreName("");
      setTotalAmount("");
      setBillDate("");
    } catch (err) {
      console.error(err);
      alert("Failed to save bill");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Upload Bill</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Store Name"
          value={storeName}
          onChange={(e) => setStoreName(e.target.value)}
        />

        <br /><br />

        <input
          type="number"
          placeholder="Amount"
          value={totalAmount}
          onChange={(e) => setTotalAmount(e.target.value)}
        />

        <br /><br />

        <input
          type="date"
          value={billDate}
          onChange={(e) => setBillDate(e.target.value)}
        />

        <br /><br />

        <button type="submit">
          Save Bill
        </button>
      </form>
    </div>
  );
}

export default UploadBill;