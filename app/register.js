import { useRouter } from "expo-router"; // Import router buat navigasi
import { useState } from "react";
import { Alert, StyleSheet, Text, View } from "react-native";

export default function Register() {
  const router = useRouter(); // Inisialisasi router
  const [name, setName] = useState(""); // State buat nama
  const [email, setEmail] = useState(""); // State buat email
  const [password, setPassword] = useState(""); // State buat password

  const handleRegister = () => {
    // 1. Validasi Empty
    if (!name || !email || !password) {
      return Alert.alert("Waduh Bro!", "Isi semua datanya dulu dong.");
    }

    // 2. Validasi Email RegEx
    const emailPattern = /\S+@\S+\.\S+/;
    if (!emailPattern.test(email)) {
      return Alert.alert(
        "Format Salah",
        "Coba cek lagi email lo, kayaknya ada yang typo.",
      );
    }

    // 3. Jika Lolos, pindah ke Home & bawa data Nama
    Alert.alert("Sukses!", "Akun lo berhasil dibuat!");
    router.replace({ pathname: "/home", params: { userName: name } }); // Pindah ke home
  };

  return (
    <Keyboardavoidingview behavior="{Platform.OS" ios="" padding="2" height="2">
      <Touchablewithoutfeedback onpress="{Keyboard.dismiss}">
        <View>
          <Text>Buat Akun Baru 🚀</Text>

          <Textinput
            placeholder="Nama Lengkap"
            value="{name}"
            onchangetext="{setName}"
            update=""
            state=""
            name=""
          >
            <Textinput
              placeholder="Email Aktif"
              keyboardtype="email-address"
              autocapitalize="none"
              value="{email}"
              onchangetext="{setEmail}"
              update=""
              state=""
              email=""
            >
              <Textinput
                placeholder="Password Minimal 6 Karakter"
                securetextentry=""
                value="{password}"
                onchangetext="{setPassword}"
                update=""
                state=""
                password=""
              >
                <Textouchableopacity onpress="{handleRegister}">
                  <text>Daftar Sekarang</text>
                </Textouchableopacity>
              </Textinput>
            </Textinput>
          </Textinput>
        </View>
      </Touchablewithoutfeedback>
    </Keyboardavoidingview>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f6fa" },
  inner: { padding: 30, flex: 1, justifyContent: "center" },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 30,
    textAlign: "center",
    color: "#2f3640",
  },
  input: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#dcdde1",
  },
  button: {
    backgroundColor: "#e67e22",
    padding: 18,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
});
