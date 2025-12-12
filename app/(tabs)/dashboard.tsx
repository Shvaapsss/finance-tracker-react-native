import { useTransactions } from "@/src/entities/transaction/model/useTransactions";
import { StyleSheet, Text, View } from "react-native";

export default function Dashboard() {
  const { transactions } = useTransactions();

  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = income - expense;

  const textPercent =
    income > 0 ? (expense / income) * 100 : expense > 0 ? 100 : 0;
  const barPercent = Math.min(textPercent, 100);

  const isOverBudget = expense > income;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Overview</Text>

      {/* BALANCE */}
      <View style={styles.balanceCard}>
        <Text style={styles.label}>Current Balance</Text>
        <Text
          style={[
            styles.balance,
            { color: balance >= 0 ? "green" : "red" },
          ]}
        >
          {balance}
        </Text>

        {isOverBudget && (
          <Text style={styles.warning}>⚠ Expenses exceed income</Text>
        )}
      </View>

      {/* PROGRESS */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Expenses vs Income</Text>

        <View style={styles.progressBar}>
          <View
            style={[
              styles.progressExpense,
              { width: `${barPercent}%` },
            ]}
          />
        </View>

        <Text style={styles.percentText}>
          Expenses: {textPercent.toFixed(1)}%
        </Text>
      </View>

      {/* STATS */}
      <View style={styles.row}>
        <View style={styles.statCard}>
          <Text style={styles.statLabel}>Income</Text>
          <Text style={styles.income}>+{income}</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statLabel}>Expenses</Text>
          <Text style={styles.expense}>-{expense}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#fafafa" },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 16 },

  balanceCard: {
    padding: 20,
    borderRadius: 14,
    borderWidth: 1,
    marginBottom: 20,
    backgroundColor: "#f9fafb",
    borderColor: "#e5e7eb",
  },
  label: { color: "gray", marginBottom: 4 },
  balance: { fontSize: 30, fontWeight: "bold" },
  warning: {
    marginTop: 6,
    color: "#ef4444",
    fontSize: 12,
    fontWeight: "bold",
  },

  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontWeight: "bold",
    marginBottom: 8,
  },

  progressBar: {
    height: 12,
    backgroundColor: "#e5e7eb",
    borderRadius: 6,
    overflow: "hidden",
  },
  progressExpense: {
    height: "100%",
    backgroundColor: "#ef4444",
  },
  percentText: {
    marginTop: 6,
    color: "gray",
    fontSize: 12,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  statCard: {
    width: "48%",
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    backgroundColor: "#f9fafb",
    borderColor: "#e5e7eb",
  },
  statLabel: {
    color: "gray",
    marginBottom: 4,
  },
  income: {
    color: "green",
    fontWeight: "bold",
    fontSize: 18,
  },
  expense: {
    color: "red",
    fontWeight: "bold",
    fontSize: 18,
  },
});
