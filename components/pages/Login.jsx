import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Card from "../_ui/Card";
import LoginForm from "../organisms/LoginForm";
import { colors } from "../theme";

export default function Login() {
  return (
    <View style={styles.container}>
      <Card
        style={{
          boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.12)",
          width: "90%",
          height: 530,
        }}
      >
        <View style={styles.innerContainer}>
          <View style={styles.header}>
            <Text style={{ color: colors.primary, fontSize: 32 }}>
              Selamat Datang!
            </Text>
            <Text style={{ fontSize: 16, textAlign: "center" }}>
              Siap untuk petualangan rasa hari ini di KantinKreatif?
            </Text>
          </View>
          <LoginForm />
          <View style={styles.signupContainer}>
            <Text>Belum punya akun? </Text>
            <TouchableOpacity>
              <Text style={{ color: colors.secondary }}>Daftar Sekarang!</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: colors.background,
  },
  header: {
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
  },
  innerContainer: {
    flexWrap: "wrap",
    gap: 30,
  },
  signupContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
});
