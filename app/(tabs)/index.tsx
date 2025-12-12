import { useTransactions } from "@/src/entities/transaction/model/useTransactions";
import { TransactionCard } from "@/src/shared/ui/TransactionCard";
import { useMemo, useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";

export default function Transactions() {
  const { transactions, loading } = useTransactions();
  const [filter, setFilter] = useState<"all" | "income" | "expense">("all");

  const filteredTransactions = useMemo(() => {
    if (filter === "all") return transactions;
    return transactions.filter((t) => t.type === filter);
  }, [transactions, filter]);

  if (loading) {
    return (
      <View style={styles.center}>
        <Text>Loading...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Transactions</Text>

      {/* FILTER */}
      <View style={styles.filters}>
        {["all", "income", "expense"].map((f) => (
          <Pressable
            key={f}
            onPress={() => setFilter(f as any)}
            style={[
              styles.filterButton,
              filter === f && styles.filterButtonActive,
            ]}
          >
            <Text
              style={[
                styles.filterText,
                filter === f && styles.filterTextActive,
              ]}
            >
              {f.toUpperCase()}
            </Text>
          </Pressable>
        ))}
      </View>

      <FlatList
        data={filteredTransactions}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <TransactionCard item={item} />}
        ListEmptyComponent={
          <Text style={styles.empty}>No transactions yet</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 12 },
  filters: { flexDirection: "row", marginBottom: 12 },
  filterButton: {
    flex: 1,
    padding: 10,
    marginHorizontal: 4,
    borderRadius: 8,
    backgroundColor: "#e5e7eb",
  },
  filterButtonActive: {
    backgroundColor: "#4f46e5",
  },
  filterText: {
    textAlign: "center",
    fontWeight: "bold",
    color: "black",
  },
  filterTextActive: {
    color: "white",
  },
  empty: {
    textAlign: "center",
    marginTop: 20,
    color: "gray",
  },
});
