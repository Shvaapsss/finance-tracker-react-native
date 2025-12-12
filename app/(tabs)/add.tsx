import { useTransactions } from "@/src/entities/transaction/model/useTransactions";
import { zodResolver } from "@hookform/resolvers/zod";
import { router } from "expo-router";
import { Controller, SubmitHandler, useForm } from "react-hook-form";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { z } from "zod";

const CATEGORIES = ["Food", "Transport", "Housing", "Entertainment", "Other"] as const;

const TYPES = ["income", "expense"] as const;

const schema = z.object({
  title: z.string().min(2, "Title too short"),
  amount: z
    .string()
    .min(1, "Amount is required")
    .regex(/^\d+(\.\d+)?$/, "Amount must be a number"),
  category: z.string(),
  type: z.enum(["income", "expense"]),
});

type FormData = z.infer<typeof schema>;

export default function Add() {
  const { addTransaction } = useTransactions();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
  resolver: zodResolver(schema),
  defaultValues: {
  category: "Other",
  type: "expense",
},

});


const onSubmit: SubmitHandler<FormData> = async (data) => {
  await addTransaction(
    data.title,
    Number(data.amount),
    data.category as any,
    data.type
  );
  router.replace("/(tabs)");
};



  return (
    <View style={styles.container}>
      <Text style={styles.title}>Add transaction</Text>

      <Text>Title</Text>
      <Controller
        control={control}
        name="title"
        render={({ field: { onChange, value } }) => (
          <TextInput style={styles.input} value={value} onChangeText={onChange} />
        )}
      />
      {errors.title && <Text style={styles.error}>{errors.title.message}</Text>}

      <Text>Amount</Text>
      <Controller
        control={control}
        name="amount"
        render={({ field: { onChange, value } }) => (
          <TextInput
            style={styles.input}
            keyboardType="numeric"
            value={value}
            onChangeText={onChange}
          />
        )}
      />
      {errors.amount && <Text style={styles.error}>{errors.amount.message}</Text>}

<Text>Type</Text>
<Controller
  control={control}
  name="type"
  render={({ field: { onChange, value } }) => (
    <View style={{ flexDirection: "row", marginBottom: 12 }}>
      {TYPES.map((t) => (
        <Pressable
          key={t}
          onPress={() => onChange(t)}
          style={{
            flex: 1,
            padding: 10,
            marginHorizontal: 4,
            borderRadius: 8,
            backgroundColor: value === t ? "#4f46e5" : "#e5e7eb",
          }}
        >
          <Text
            style={{
              textAlign: "center",
              color: value === t ? "white" : "black",
              fontWeight: "bold",
            }}
          >
            {t.toUpperCase()}
          </Text>
        </Pressable>
      ))}
    </View>
  )}
/>


<Text>Category</Text>
<Controller
  control={control}
  name="category"
  render={({ field: { onChange, value } }) => (
    <View style={{ flexDirection: "row", flexWrap: "wrap", marginBottom: 12 }}>
      {CATEGORIES.map((cat) => (
        <Pressable
          key={cat}
          onPress={() => onChange(cat)}
          style={{
            padding: 8,
            margin: 4,
            borderRadius: 8,
            backgroundColor: value === cat ? "#4f46e5" : "#e5e7eb",
          }}
        >
          <Text style={{ color: value === cat ? "white" : "black" }}>
            {cat}
          </Text>
        </Pressable>
      ))}
    </View>
  )}
/>

      <Pressable
  style={styles.button}
  onPress={handleSubmit(onSubmit)}
>

        <Text style={styles.buttonText}>Save</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 16 },
  input: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 10,
    marginBottom: 8,
  },
  button: {
    backgroundColor: "#4f46e5",
    padding: 14,
    borderRadius: 8,
    marginTop: 10,
  },
  buttonText: { color: "white", textAlign: "center", fontWeight: "bold" },
  error: { color: "red", marginBottom: 6 },
});
