import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { colors } from "../theme";

export default function Navbar() {
  return (
    <View style={styles.container}>
      <View style={styles.icon}>
        <Ionicons name="fast-food-outline" size={26} color={colors.primary} />
        <Text
          style={{ fontSize: 26, color: colors.primary, fontWeight: "bold" }}
        >
          KantinKreatif
        </Text>
      </View>
      <TouchableOpacity>
        <Ionicons name="cart-outline" size={26} color={colors.primary} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    padding: 10,
    paddingHorizontal: 15,
    backgroundColor: "white",
    justifyContent: "space-between",
    boxShadow: "0px 2px 6px rgba(0,0,0,0.06)",
  },
  icon: {
    gap: 5,
    flexDirection: "row",
  },
});
