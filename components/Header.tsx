import { View, Text, StyleSheet, Image } from "react-native"

export default function Header() {
  return (
    <View style={styles.container}>
      {/* Left side - Logo */}
      <View style={styles.logoSection}>
        <Text style={styles.logo}>👨‍⚕️ HealthCast</Text>
      </View>
      <Image source={{ uri: "https://i.pravatar.cc/150?img=12" }} style={styles.avatar} />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  logoSection: {
    flex: 1,
  },
  logo: {
    fontSize: 18,
    fontWeight: "700",
    color: "#000",
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#e0e0e0",
  },
})
