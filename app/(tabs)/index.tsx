import { View, Text, StyleSheet } from "react-native";

export default function DashboardScreen() {
  return (
    <View style={styles.container}>
      {/* HEADER SECTION (FLEX: 1) */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Smart Dashboard</Text>
      </View>

      {/* GRID SECTION (FLEX: 3) */}
      <View style={styles.gridContainer}>
        <View style={styles.row}>
          <View style={[styles.box, { backgroundColor: "#3498db" }]}>
            <Text style={styles.boxText}>Stats</Text>
          </View>
          <View style={[styles.box, { backgroundColor: "#2ecc71" }]}>
            <Text style={styles.boxText}>Health</Text>
          </View>
        </View>

        <View style={styles.row}>
          <View style={[styles.box, { backgroundColor: "#e67e22" }]}>
            <Text style={styles.boxText}>Tasks</Text>
          </View>
          <View style={[styles.boxabsolute, { backgroundColor: "#9b59b6" }]}>
            <Text style={styles.boxText}>Settings</Text>
          </View>
        </View>
      </View>

      {/* FOOTER SECTION (ABSOLUTE POSITION) */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>v1.0.4 Online</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, // Full screen
    backgroundColor: "#f3d0d0",
  },
  header: {
    flex: 1, // Ngambil 1 bagian dari total flex
    justifyContent: "center",
    alignItems: "center",
    borderBottomWidth: 1,
    borderColor: "#333",
  },
  headerTitle: {
    color: "#1b1919",
    fontSize: 28,
    fontWeight: "bold",
  },
  gridContainer: {
    flex: 4, // Ngambil porsi lebih besar
    padding: 20,
    justifyContent: "space-around",
  },
  row: {
    flexDirection: "row", // Sejajar kiri ke kanan
    justifyContent: "space-between", // Jarak antar box
    alignContent: "flex-start", // Pastikan box tetap di bawah
  },
  box: {
    width: "45%",
    height: 150,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    elevation: 5, // Shadow Android
  },
  boxabsolute: {
    width: "25%",
    height: 150,
    borderRadius: 70,
    justifyContent: "center",
    alignItems: "center",
    elevation: 5, // Shadow Android
    position: "absolute",
    top: -30,
    right: -15,
  },
  boxText: {
    color: "#fff",
    fontWeight: "bold",
  },
  footer: {
    flex: 1, //
    position: "fixed", // Buat footer tetap di posisi
    // position: "absolute", // Buat footer tetap di posisi
    bottom: 20,
    right: 20,
    borderTopWidth: 1,
    borderColor: "#0c0c0c",
  },
  footerText: {
    color: "#3498db",
    fontSize: 20,
    //posisi teks di tengah, tapi karena posisi footer fixed, kita bisa gunakan textAlign untuk memastikan teks tetap di tengah
    textAlign: "center",
    fontStyle: "italic",
  },
});
