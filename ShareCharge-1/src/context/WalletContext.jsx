import { createContext, useContext, useState,useEffect } from "react";
import { getBalance } from "../auth/wallet";
const WalletContext = createContext();



export const WalletProvider = ({ children }) => {
  const [balance, setBalance] = useState(); // Starting balance

  const [money,setmoney]=useState()
    useEffect(()=>{
      const fetchBalance=async()=>{
        const response=await getBalance()
        setBalance(response.balance)
      }
      fetchBalance();
    },[]);
    

  
  const addFunds = (amount) => {
    setBalance((prevBalance) => prevBalance + amount);
  };

  return (
    <WalletContext.Provider value={{ balance, addFunds }}>
      {children}
    </WalletContext.Provider>
  );
};

export const useWallet = () => useContext(WalletContext);
