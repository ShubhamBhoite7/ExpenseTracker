import { useEffect, useState } from "react";
import API from "../services/api";

const Dashboard = () => {
  const [transactions, setTransactions] = useState([]);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");

  const fetchTransactions = async () => {
    try {
      const { data } = await API.get("/transactions");
      setTransactions(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  const addTransaction = async (e) => {
    e.preventDefault();

    try {
      await API.post("/transactions", { title, amount });
      setTitle("");
      setAmount("");
      fetchTransactions();
    } catch (error) {
      console.log(error);
    }
  };

  const deleteTransaction = async (id) => {
    try {
      await API.delete(`/transactions/${id}`);
      fetchTransactions();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h2 className="text-2xl font-bold mb-6">Dashboard</h2>

      {/* Add Transaction */}
      <form
        onSubmit={addTransaction}
        className="bg-white p-4 rounded shadow mb-6"
      >
        <div className="flex gap-4">
          <input
            type="text"
            placeholder="Title"
            className="border p-2 flex-1 rounded"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <input
            type="number"
            placeholder="Amount"
            className="border p-2 flex-1 rounded"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />

          <button className="bg-green-500 text-white px-4 rounded">Add</button>
        </div>
      </form>

      {/* Transactions List */}
      <div className="space-y-3">
        {transactions.map((txn) => (
          <div
            key={txn._id}
            className="bg-white p-4 rounded shadow flex justify-between"
          >
            <div>
              <h3 className="font-semibold">{txn.title}</h3>
              <p>₹ {txn.amount}</p>
            </div>

            <button
              onClick={() => deleteTransaction(txn._id)}
              className="bg-red-500 text-white px-3 py-1 rounded"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
