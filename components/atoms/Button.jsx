import { StyleSheet, Text, TouchableOpacity } from "react-native";

export default function Button({ color, style, text, size, onClick }) {
  const styles = StyleSheet.create({
    button: {
      backgroundColor: color,
      height: 50,
      width: size == "xl" ? "100%" : 140,
      justifyContent: "center",
      alignItems: "center",
      borderRadius: 20,
    },
    text: {
      color: "white",
      fontSize: size == "xl" ? 28 : 16,
    },
  });

  return (
    <TouchableOpacity style={[style, styles.button]} onPress={onClick}>
      <Text style={styles.text}>{text}</Text>
    </TouchableOpacity>
  );
}
