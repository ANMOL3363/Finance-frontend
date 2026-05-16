
import { useEffect, useState } from "react";
import {
  Wallet,
  ArrowUpCircle,
  ArrowDownCircle,
  LayoutDashboard,
  ArrowLeftRight,
  BarChart3,
  Search,
  TrendingUp,
  TrendingDown,
} from "lucide-react";
import "./App.css";

const categoryStyles = {
  salary: { icon: "💼", color: "#51cf66" },
  food: { icon: "🍔", color: "#ff6b6b" },
  utilities: { icon: "⚡", color: "#ff922b" },
  entertainment: { icon: "🎬", color: "#cc5de8" },
  default: { icon: "💸", color: "#94a3b8" },
};

export default function App() {
  const [transactions, setTransactions] = useState([]);
  const [editId, setEditId] = useState(null);

  const API_URL = "https://finance-backend-0e1t.onrender.com/api";

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(`${API_URL}/transactions`);
        const data = await res.json();
        setTransactions(data);
      } catch (err) {
        console.error("Fetch error:", err);
      }
    };

    fetchData();
  }, []);

  
  const addTransaction = async () => {
  const categoryInput = document.getElementById("category");
  const amountInput = document.getElementById("amount");
  const typeInput = document.getElementById("type");

  const category = categoryInput.value.trim();
  const amount = amountInput.value;
  const type = typeInput.value;

  if (!category || !amount) {
    alert("Please fill all fields");
    return;
  }

  try 
  {
    if (editId) {
  // UPDATE
  await fetch(`${API_URL}/transactions/${editId}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      category,
      amount: Number(amount),
      type,
    }),
  });

  setEditId(null);
  } 
  else {
  const res = await fetch(`${API_URL}/transactions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      category,
      amount: Number(amount),
      type,
    }),
  });

  if (!res.ok) {
    throw new Error("Failed to add transaction");
  }
}

    const updated = await fetch(`${API_URL}/transactions`);
    const data = await updated.json();
    setTransactions(data);

    categoryInput.value = "";
    amountInput.value = "";

    categoryInput.focus();

  } catch (err) {
    console.error("Add error:", err);
    alert("Something went wrong");
  }
  };

  const deleteTransaction = async (id) => {
  try {
    await fetch(`${API_URL}/transactions/${id}`, {
      method: "DELETE",
    });

    const res = await fetch(`${API_URL}/transactions`);
    const data = await res.json();
    setTransactions(data);
  } catch (err) {
    console.error("Delete error:", err);
  }
};
  const startEdit = (t) => {
    console.log("Editing:", t); // 👈 add this for debug

    document.getElementById("category").value = t.category;
    document.getElementById("amount").value = t.amount;
    document.getElementById("type").value = t.type;

    setEditId(t._id);
 };



  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((acc, t) => acc + t.amount, 0);

  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce((acc, t) => acc + t.amount, 0);

  const balance = income - expense;

  return (
    <div className="app-shell">
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <div className="orb orb-3" />

      <aside className="sidebar">
        <div className="sidebar-brand">
          <span className="brand-icon">₹</span>
          <span className="brand-name">Finance</span>
        </div>

        <nav className="sidebar-nav">
          <button className="nav-item nav-item--active">
            <LayoutDashboard size={18} />
            Dashboard
            <span className="nav-pip" />
          </button>
          <button className="nav-item">
            <ArrowLeftRight size={18} />
            Transactions
          </button>
          <button className="nav-item">
            <BarChart3 size={18} />
            Analytics
          </button>
        </nav>

        <div className="sidebar-footer">
          <div className="avatar">A</div>
          <div className="user-info">
            <span className="user-label">Logged in as</span>
            <span className="user-name">User</span>
          </div>
          <div className="status-dot" />
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <p className="topbar-sub">{new Date().toDateString()}</p>
            <h2 className="topbar-title">Dashboard</h2>
          </div>

          <div className="search-wrap">
            <Search size={15} className="search-icon" />
            <input
              type="text"
              placeholder="Search transactions…"
              className="search-input"
            />
          </div>
        </header>

        <div className="page-body">
          <div className="welcome-row">
             <div className="txn-form">
                      <div className="txn-form">
  <input
    id="category"
    type="text"
    placeholder="Category"
    className="form-input"
    onKeyDown={(e) => {
    if (e.key === "Enter") addTransaction();
  }}
  />

  <input
    id="amount"
    type="number"
    placeholder="Amount"
    className="form-input"
  />

  <select id="type" className="form-input">
    <option value="income">Income</option>
    <option value="expense">Expense</option>
  </select>

  <button onClick={addTransaction} className="form-btn">
    {editId ? "Update" : "+ Add"}
  </button>
</div>
              </div>
          </div>

          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-top">
                <span className="stat-label">Total Balance</span>
                <div className="stat-icon-wrap stat-icon-wrap--blue">
                  <Wallet size={20} />
                </div>
              </div>
              <p className="stat-value">₹{balance}</p>
              <div className="stat-footer">
                <TrendingUp size={13} />
                <span className="stat-change stat-change--up">Live data</span>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-top">
                <span className="stat-label">Income</span>
                <div className="stat-icon-wrap stat-icon-wrap--green">
                  <ArrowUpCircle size={20} />
                </div>
              </div>
              <p className="stat-value">₹{income}</p>
              <div className="stat-footer">
                <TrendingUp size={13} />
                <span className="stat-change stat-change--up">Live data</span>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-top">
                <span className="stat-label">Expenses</span>
                <div className="stat-icon-wrap stat-icon-wrap--red">
                  <ArrowDownCircle size={20} />
                </div>
              </div>
              <p className="stat-value">₹{expense}</p>
              <div className="stat-footer">
                <TrendingDown size={13} />
                <span className="stat-change stat-change--down">Live data</span>
              </div>
            </div>
          </div>

          <div className="txn-panel">
            <div className="txn-header">
              <h2 className="txn-title">Recent Transactions</h2>
              <button className="txn-view-all">View All →</button>
            </div>

            <div className="txn-list">
              {transactions.map((t) => {
                const style =
                  categoryStyles[t.category] || categoryStyles.default;

                return (
                  <div key={t._id} className="txn-row">
                    <div
                      className="txn-emoji-wrap"
                      style={{
                        background: `${style.color}18`,
                        border: `1.5px solid ${style.color}40`,
                      }}
                    >
                      <span className="txn-emoji">{style.icon}</span>
                    </div>

                    <div className="txn-info">
                      <p className="txn-name">
                        {t.type === "income"
                          ? "💰 Income"
                          : "💸 Expense"}{" "}
                        - {t.category}
                      </p>
                      <p className="txn-category">{t.category}</p>
                    </div>

                    <div className="txn-right">
                      <p
                        className={`txn-amount ${
                          t.amount > 0
                            ? "txn-amount--in"
                            : "txn-amount--out"
                        }`}
                      >
                        {t.amount > 0 ? "+" : ""}₹
                        {Math.abs(t.amount).toLocaleString("en-IN")}
                      </p>

                      <span
                        className={`txn-pill ${
                          t.amount > 0
                            ? "txn-pill--in"
                            : "txn-pill--out"
                        }`}
                        
                      >
                        {t.amount > 0 ? "Credit" : "Debit"}
                      </span>
                      <button onClick={() => startEdit(t)} className="delete-btn">
                        ✏️
                      </button>
                      <button onClick={() => deleteTransaction(t._id)} className="delete-btn">
                        🗑
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}