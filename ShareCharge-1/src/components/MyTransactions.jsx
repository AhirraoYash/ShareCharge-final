import React, { useState, useEffect } from "react";

import { X } from "lucide-react";
import noTransactionsImage from "/images/notransactions.png";
import { motion } from "framer-motion";
import { getTransactions } from "../auth/wallet";

const MyTransactions = ({ closeTransactions }) => {
  const [activeTab, setActiveTab] = useState("wallet");
  
  // Sample transactions data
  const [walletTransactions, setWalletTransactions] = useState([]);

  const evTransactions = [];
  const transactionsToShow =
    activeTab === "wallet" ? walletTransactions : evTransactions;


    useEffect(() => {
      const fetchData = async () => {
        try {
          console.log("before called")
          const response = await getTransactions();
          if (response.success) {
            setWalletTransactions(response.transactions);
          } else {
            console.error("Failed to fetch transactions");
          }
        } catch (error) {
          console.error("Error fetching transactions:", error);
        }
      };
  
      fetchData();
    }, []);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center">
      {/* Background Blur with 60% opacity */}
      <div 
        className="absolute inset-0 bg-black bg-opacity-60 backdrop-blur-sm"
        onClick={closeTransactions}
      />

      {/* Transactions Popup */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="relative bg-white bg-opacity-60 backdrop-blur-lg rounded-xl shadow-2xl z-[101] w-full max-w-2xl p-6 animate_animated animate_fadeInUp"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={closeTransactions}
          className="absolute top-4 right-4 text-gray-600 hover:text-red-500 transition-colors"
        >
          <X size={24} />
        </button>

        <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">My Transactions</h2>

        <div className="flex justify-center space-x-4 mb-6">
          <button
            onClick={() => setActiveTab("wallet")}
            className={`px-4 py-2 rounded-full font-medium ${
              activeTab === "wallet" ? "bg-[#32CD32] text-white" : "bg-gray-200 text-gray-700"
            }`}
          >
            Wallet Transactions
          </button>
          <button
            onClick={() => setActiveTab("ev")}
            className={`px-4 py-2 rounded-full font-medium ${
              activeTab === "ev" ? "bg-[#32CD32] text-white" : "bg-gray-200 text-gray-700"
            }`}
          >
            EV Transactions
          </button>
        </div>

        {transactionsToShow.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-10 text-center text-gray-500">
            <img src={noTransactionsImage} alt="No transactions" className="w-48 h-48 mb-4 opacity-80" />
            <p className="text-lg font-medium">
              No {activeTab === "wallet" ? "wallet" : "EV"} transactions yet.
            </p>
          </div>
        ) : (
          <div className="space-y-4 max-h-96 overflow-y-auto px-2">
            {transactionsToShow.map((txn, index) => (
              <div key={index} className="border border-gray-300 p-4 rounded-xl shadow bg-gray-50">
                <p className="text-gray-800 font-medium">
                  Transaction ID: <span className="font-normal">{txn.id}</span>
                </p>
                <p className="text-gray-800">Amount: ₹{txn.amount}</p>
                <p className="text-gray-600 text-sm">Date: {txn.date}</p>
                <p className="text-gray-600 text-sm">Time: {txn.time}</p>
              </div>
            ))}
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default MyTransactions;