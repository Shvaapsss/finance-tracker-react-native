import { Transaction } from "@/src/entities/transaction/model/types";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

const categoryIcons: Record<string, any> = {
  Food: "fast-food",
  Transport: "car",
  Housing: "home",
  Entertainment: "game-controller",
  Other: "ellipsis-horizontal",
};

export function TransactionCard({ item }: { item: Transaction }) {
  const isIncome = item.type === "income";

  return (
    <Pressable
      style={styles.card}
      onPress={() => router.push(`/details/${item.id}`)}
    >
      <View style={styles.row}>
        <Ionicons
          name={categoryIcons[item.category]}
          size={20}
          color="#4f46e5"
        />
        <Text style={styles.title}>{item.title}</Text>
      </View>

      <Text
        style={[
          styles.amount,
          isIncome ? styles.income : styles.expense,
        ]}
      >
        {isIncome ? "+" : "-"}{item.amount}
      </Text>

      <Text style={styles.meta}>
        {item.category} · {new Date(item.createdAt).toLocaleDateString()}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 16,
    borderWidth: 1,
    borderRadius: 12,
    marginBottom: 12,
    backgroundColor: "#f9fafb",
    borderColor: "#e5e7eb",
  },
  row: { flexDirection: "row", alignItems: "center", gap: 10 },
  title: {
    fontWeight: "bold",
    fontSize: 16,
    color: "#1f2937",
  },
  amount: {
    marginTop: 8,
    fontSize: 18,
    fontWeight: "bold",
  },
  income: {
    color: "green",
  },
  expense: {
    color: "red",
  },
  meta: {
    marginTop: 4,
    fontSize: 12,
    color: "gray",
  },
});
