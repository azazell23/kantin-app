import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Button from "../atoms/Button";
import Input from "../atoms/Input";
import { colors } from "../theme";

const EMAIL = "example@testmail.com";
const PASSWORD = "123";

export default function Form() {
  const [email, setEmail] = useState("example@testmail.com");
  const [password, setPassword] = useState("123");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({
    email: "",
    password: "",
  });

  const handleLogin = () => {
    if (email === "" && password === "") {
      setErrors({
        ...errors,
        email: "Input the required fields.",
      });
    } else if (email === EMAIL && password === PASSWORD) {
      router.replace("/(tabs)/home");
    } else if (email !== EMAIL) {
      setErrors({
        ...errors,
        email: "Email is not registered",
      });
    } else if (password !== PASSWORD) {
      setErrors({
        ...errors,
        password: "Password is wrong.",
      });
    }
  };

  return (
    <View style={styles.container}>
      <View>
        <Input
          label={"Email"}
          placeholder={"example@testmail.com"}
          onChangeText={(text) => setEmail(text)}
          value={email}
          leftIcon={<Ionicons name="mail-outline" size={20} />}
        />
        {errors.email && <Text>{errors.email}</Text>}
      </View>
      <View>
        <Input
          label={"Password"}
          placeholder={"**********"}
          onChangeText={(text) => setPassword(text)}
          secureTextEntry={!showPassword}
          value={password}
          leftIcon={<Ionicons name="key-outline" size={20} />}
          rightIcon={
            showPassword ? (
              <Ionicons name="eye-off-outline" size={20} />
            ) : (
              <Ionicons name="eye-outline" size={20} />
            )
          }
          rightIconOnClick={() => setShowPassword(!showPassword)}
        />
        {errors.password && <Text>{errors.password}</Text>}
      </View>
      <Text style={styles.text}>Lupa Password?</Text>
      <Button
        onClick={() => handleLogin()}
        color={colors.primary}
        size={"xl"}
        text={"Masuk"}
      />
      <View style={styles.divider}>
        <View style={styles.line}></View>
        <Text style={{ color: "#FFB59D" }}>ATAU</Text>
        <View style={styles.line}></View>
      </View>
      <View style={styles.loginOptionSection}>
        <TouchableOpacity style={styles.loginOptions}>
          <Ionicons name="logo-google" size={24} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.loginOptions}>
          <Ionicons name="logo-x" size={24} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.loginOptions}>
          <Ionicons name="logo-facebook" size={28} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 10,
  },
  text: {
    textAlign: "right",
    color: colors.primary,
  },
  divider: {
    flexDirection: "row",
    justifyContent: "space-evenly",
    alignItems: "center",
  },
  line: {
    height: 0,
    width: "40%",
    borderTopWidth: 1,
    borderTopColor: colors.background,
  },
  loginOptionSection: {
    flexDirection: "row",
    justifyContent: "space-evenly",
  },
  loginOptions: {
    borderRadius: 28,
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
  },
});
