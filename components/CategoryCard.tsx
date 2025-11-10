import { View, Text, StyleSheet } from "react-native"
import { Colors } from "../constants/Colors"

type CategoryCardProps = {
  title: string
  icon: string
  color: string
}

export default function CategoryCard({ title, icon, color }: CategoryCardProps) {
  return (
    <View style={[styles.container, { backgroundColor: color }]}>
      <Text style={styles.icon}>{icon}</Text>
      <Text style={styles.title}>{title}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginHorizontal: 8,
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
    justifyContent: "center",
    minHeight: 100,
  },
  icon: {
    fontSize: 32,
    marginBottom: 8,
  },
  title: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.textPrimary,
  },
})
