import { View, Text, StyleSheet, TouchableOpacity } from "react-native"
import { Colors } from "../../constants/Colors"

export default function HeroSection() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Understand medical conditions with doctor-approved audio</Text>
      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Browse Library</Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.lightGray,
    marginHorizontal: 16,
    marginVertical: 16,
    borderRadius: 12,
    padding: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    color: Colors.textPrimary,
    marginBottom: 16,
    lineHeight: 24,
  },
  button: {
    backgroundColor: Colors.primary,
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: "center",
  },
  buttonText: {
    color: Colors.background,
    fontSize: 14,
    fontWeight: "600",
  },
})
