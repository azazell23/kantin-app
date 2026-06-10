import { StyleSheet, View } from "react-native";

export default function Card({ children, style }) {
  return <View style={[styles.card, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 20,
    padding: 20,
    paddingHorizontal: 30,
    backgroundColor: "#fff",
    flexWrap: "wrap",
  },
});
