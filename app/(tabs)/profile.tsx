import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
    Alert,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type Currency = "USD" | "EUR";
type Theme = "Light" | "Dark";

export default function Profile() {
  const [currency, setCurrency] = useState<Currency>("USD");
  const [theme, setTheme] = useState<Theme>("Light");

  useEffect(() => {
    const loadSettings = async () => {
      const savedCurrency = await AsyncStorage.getItem("currency");
      const savedTheme = await AsyncStorage.getItem("theme");

      if (savedCurrency) setCurrency(savedCurrency as Currency);
      if (savedTheme) setTheme(savedTheme as Theme);
    };

    loadSettings();
  }, []);

  const changeCurrency = async (value: Currency) => {
    setCurrency(value);
    await AsyncStorage.setItem("currency", value);
    Alert.alert("Currency changed", `Selected: ${value}`);
  };

  const changeTheme = async (value: Theme) => {
    setTheme(value);
    await AsyncStorage.setItem("theme", value);
    Alert.alert("Theme changed", `Selected: ${value}`);
  };

  const logout = async () => {
    await AsyncStorage.removeItem("token");
    router.replace("/(auth)/login");
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>Profile & Settings</Text>

        {/* USER */}
        <View style={styles.card}>
          <Ionicons name="person-circle" size={64} color="#4f46e5" />
          <Text style={styles.userName}>Guest User</Text>
          <Text style={styles.userEmail}>local-session</Text>
        </View>

        {/* CURRENT SETTINGS */}
        <View style={styles.infoCard}>
          <Text>
            Current currency: <Text style={styles.bold}>{currency}</Text>
          </Text>
          <Text>
            Current theme: <Text style={styles.bold}>{theme}</Text>
          </Text>
        </View>

        {/* CURRENCY */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Currency</Text>
          <View style={styles.row}>
            {(["USD", "EUR"] as Currency[]).map((c) => (
              <Pressable
                key={c}
                onPress={() => changeCurrency(c)}
                style={[
                  styles.option,
                  currency === c && styles.optionActive,
                ]}
              >
                <Text
                  style={[
                    styles.optionText,
                    currency === c && styles.optionTextActive,
                  ]}
                >
                  {c}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        {/* THEME */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Theme</Text>
          <View style={styles.row}>
            {(["Light", "Dark"] as Theme[]).map((t) => (
              <Pressable
                key={t}
                onPress={() => changeTheme(t)}
                style={[
                  styles.option,
                  theme === t && styles.optionActive,
                ]}
              >
                <Text
                  style={[
                    styles.optionText,
                    theme === t && styles.optionTextActive,
                  ]}
                >
                  {t}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        {/* LOGOUT */}
        <Pressable style={styles.logoutButton} onPress={logout}>
          <Text style={styles.logoutText}>Logout</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    paddingBottom: 40, // запас для tab bar
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 16,
  },

  card: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 16,
    alignItems: "center",
    backgroundColor: "#f9fafb",
  },

  infoCard: {
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    marginBottom: 16,
    backgroundColor: "#eef2ff",
  },

  userName: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 8,
  },
  userEmail: {
    color: "gray",
    fontSize: 12,
  },

  bold: {
    fontWeight: "bold",
  },

  cardTitle: {
    fontWeight: "bold",
    marginBottom: 8,
    alignSelf: "flex-start",
  },

  row: {
    flexDirection: "row",
    width: "100%",
    justifyContent: "space-between",
  },

  option: {
    flex: 1,
    padding: 10,
    marginHorizontal: 4,
    borderRadius: 8,
    backgroundColor: "#e5e7eb",
  },
  optionActive: {
    backgroundColor: "#4f46e5",
  },
  optionText: {
    textAlign: "center",
    fontWeight: "bold",
  },
  optionTextActive: {
    color: "white",
  },

  logoutButton: {
    marginTop: 12,
    padding: 14,
    borderRadius: 10,
    backgroundColor: "#ef4444",
  },
  logoutText: {
    color: "white",
    textAlign: "center",
    fontWeight: "bold",
  },
});
