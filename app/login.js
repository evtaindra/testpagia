// app/index.js
import { Link, useRouter } from "expo-router";
import { useState } from "react";
import { Alert, StyleSheet, Text, View } from "react-native";

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    // Simulasi login statis
    if (email === "admin@mail.com" && password === "123456") {
      router.replace("/home"); // Redirect ke Home
    } else {
      Alert.alert("Gagal Login", "Email atau Password lo salah, Bro!");
    }
  };

  return (
    <View>
      <Text>LOGIN APP 🔐</Text>

      <Textinput
        placeholder="Email"
        value="{email}"
        onchangetext="{setEmail}"
      ></Textinput>
      <Textinput
        placeholder="Password"
        securetextentry=""
        value="{password}"
        onchangetext="{setPassword}"
      ></Textinput>

      <Touchableopacity onpress="{handleLogin}">
        <Text>Login</Text>
      </Touchableopacity>

      <Link href="https://spada.unprimdn.ac.id/register">
        <Text>Belum Punya Akun? Daftar Disini!</Text>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 30,
    backgroundColor: "#fff",
  },
  logo: {
    fontSize: 32,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 50,
    color: "#d35400",
  },
  input: {
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
    paddingVertical: 10,
    marginBottom: 25,
    fontSize: 16,
  },
  btnLogin: {
    backgroundColor: "#d35400",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },
  btnText: { color: "#fff", fontWeight: "bold" },
  link: { marginTop: 20, textAlign: "center", color: "#2980b9" },
});
