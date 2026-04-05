import { useState } from "react";
import SummaryCards from "./components/SummaryCards";
import BalanceTrend from "./components/BalanceTrend";
import SpendingPie from "./components/SpendingPie";
import InsightCards from "./components/InsightCards";
import TransactionsTable from "./components/TransactionsTable";
import AddTransactionModal from "./components/AddTransactionModal";
import { initialTransactions } from "./data/transactions";

function App() {
  // 🔹 State Management
  const [transactions, setTransactions] = useState(initialTransactions);
  const [userRole, setUserRole] = useState("admin");
  const [searchQuery, setSearchQuery] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTransaction, setSelectedTransaction] = useState(null);

  // 🔹 Filter Transactions (Search Feature)
  const filteredTransactions = transactions.filter((tx) => {
    const query = searchQuery.toLowerCase();
    return (
      tx.desc.toLowerCase().includes(query) ||
      tx.category.toLowerCase().includes(query)
    );
  });

  // 🔹 Add / Update Transaction
  const handleSaveTransaction = (newTransaction) => {
    if (selectedTransaction) {
      // Update existing transaction
      const updatedList = transactions.map((tx) =>
        tx.id === selectedTransaction.id
          ? { ...newTransaction, id: tx.id }
          : tx
      );
      setTransactions(updatedList);
    } else {
      // Add new transaction
      const newEntry = {
        ...newTransaction,
        id: Date.now(),
      };
      setTransactions([newEntry, ...transactions]);
    }

    setIsModalOpen(false);
  };

  // 🔹 Delete Transaction
  const handleDeleteTransaction = (id) => {
    const confirmDelete = confirm("Delete this transaction?");
    if (!confirmDelete) return;

    const updatedList = transactions.filter((tx) => tx.id !== id);
    setTransactions(updatedList);
  };

  // 🔹 Export Data to CSV
  const handleExportCSV = () => {
    if (transactions.length === 0) {
      alert("No transactions to export!");
      return;
    }

    const header = "Date,Type,Category,Amount,Description\n";

    const rows = transactions
      .map(
        (tx) =>
          `${tx.date},${tx.type},${tx.category},${tx.amount},"${tx.desc.replace(/"/g, '""')}"`
      )
      .join("\n");

    const csvContent = header + rows;

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const downloadUrl = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = downloadUrl;
    link.download = `finance-transactions-${new Date()
      .toISOString()
      .slice(0, 10)}.csv`;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 🔹 Header Section */}
      <header className="bg-white border-b sticky top-0 z-50">
        <div className="max-w-[1400px] mx-auto px-8 py-5 flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-2xl flex items-center justify-center text-white text-3xl font-bold">
              F
            </div>
            <h1 className="text-3xl font-bold tracking-tight">
              FinanceTrack
            </h1>
          </div>

          {/* Role Switch + User Info */}
          <div className="flex items-center gap-6">
            {/* Role Toggle */}
            <div className="bg-gray-100 rounded-full p-1 flex">
              <button
                onClick={() => setUserRole("admin")}
                className={`px-6 py-2 rounded-full ${
                  userRole === "admin" ? "bg-white shadow" : ""
                }`}
              >
                Admin
              </button>

              <button
                onClick={() => setUserRole("viewer")}
                className={`px-6 py-2 rounded-full ${
                  userRole === "viewer" ? "bg-white shadow" : ""
                }`}
              >
                Viewer
              </button>
            </div>

            {/* User Profile */}
            <div className="flex items-center gap-3">
              <div className="text-right">
                <p className="font-semibold">Umesh Jadhav</p>
                <p className="text-xs text-gray-500">
                  umeshrj629@gmail.com
                </p>
              </div>
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center text-white font-bold">
                UJ
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* 🔹 Main Content */}
      <div className="max-w-[1400px] mx-auto p-8">
        <SummaryCards transactions={transactions} />

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 mt-8">
          <BalanceTrend />
          <SpendingPie />
        </div>

        <InsightCards />

        <TransactionsTable
          transactions={filteredTransactions}
          role={userRole}
          onAdd={() => {
            setSelectedTransaction(null);
            setIsModalOpen(true);
          }}
          onEdit={(tx) => {
            setSelectedTransaction(tx);
            setIsModalOpen(true);
          }}
          onDelete={handleDeleteTransaction}
          searchTerm={searchQuery}
          setSearchTerm={setSearchQuery}
          onExport={handleExportCSV}
        />
      </div>

      {/* 🔹 Modal */}
      <AddTransactionModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveTransaction}
        transaction={selectedTransaction}
      />
    </div>
  );
}

export default App;