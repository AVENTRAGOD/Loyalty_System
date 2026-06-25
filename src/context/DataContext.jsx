import { createContext, useState, useEffect, useContext } from 'react';

// Custom hook for LocalStorage
function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    if (typeof window === "undefined") return initialValue;
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(error);
      return initialValue;
    }
  });

  const setValue = (value) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      if (typeof window !== "undefined") {
        window.localStorage.setItem(key, JSON.stringify(valueToStore));
      }
    } catch (error) {
      console.error(error);
    }
  };

  return [storedValue, setValue];
}

const DataContext = createContext();

export function DataProvider({ children }) {
  // Global State
  const [members, setMembers] = useLocalStorage('loyalty_members', []);
  const [rewards, setRewards] = useLocalStorage('loyalty_rewards', []);
  const [transactions, setTransactions] = useLocalStorage('loyalty_transactions', []);

  // Helper Functions
  const addMember = (memberData) => {
    const newMember = {
      ...memberData,
      id: `M${String(members.length + 1).padStart(3, '0')}`,
      points: 0,
      joinDate: new Date().toLocaleDateString(),
      status: 'Active',
      tier: 'Bronze' // Default tier
    };
    setMembers([newMember, ...members]);
    return newMember;
  };

  const addReward = (rewardData) => {
    const newReward = {
      ...rewardData,
      id: Date.now(),
      status: 'Available'
    };
    setRewards([...rewards, newReward]);
    return newReward;
  };

  const addTransaction = (transactionData) => {
    const newTx = {
      ...transactionData,
      id: Date.now(),
      date: new Date().toLocaleDateString()
    };
    setTransactions([newTx, ...transactions]);
    return newTx;
  };

  return (
    <DataContext.Provider value={{
      members,
      addMember,
      rewards,
      addReward,
      transactions,
      addTransaction
    }}>
      {children}
    </DataContext.Provider>
  );
}

export const useData = () => useContext(DataContext);
