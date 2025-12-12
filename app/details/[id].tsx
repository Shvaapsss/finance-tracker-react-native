import { useTransactions } from "@/src/entities/transaction/model/useTransactions";
import { useLocalSearchParams } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

export default function Details() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { transactions } = useTransactions();

  const item = transactions.find((t) => t.id === id);

  if (!item) {
    return (
      <View style={styles.center}>
        <Text>Transaction not found</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{item.title}</Text>
      <Text>Amount: {item.amount}</Text>
      <Text>Type: {item.type}</Text>
      <Text>Date: {new Date(item.createdAt).toLocaleString()}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 12 },
});
