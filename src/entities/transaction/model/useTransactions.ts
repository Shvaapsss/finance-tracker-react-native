import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { Category, Transaction, TransactionType } from "./types";


const STORAGE_KEY = "transactions";

export function useTransactions() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  const loadTransactions = useCallback(async () => {
    const stored = await AsyncStorage.getItem(STORAGE_KEY);
    setTransactions(stored ? JSON.parse(stored) : []);
    setLoading(false);
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadTransactions();
    }, [loadTransactions])
  );

  const addTransaction = async (
  title: string,
  amount: number,
  category: Category,
  type: TransactionType
) => {
  const newTransaction: Transaction = {
    id: Date.now().toString(),
    title,
    amount,
    type,
    category,
    createdAt: new Date().toISOString(),
  };

  const updated = [newTransaction, ...transactions];
  setTransactions(updated);
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
};


  return {
    transactions,
    loading,
    addTransaction,
  };
}
