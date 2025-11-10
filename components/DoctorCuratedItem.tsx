import { Text, StyleSheet, TouchableOpacity } from "react-native"
import { Colors } from "../constants/Colors"

type DoctorCuratedProps = {
  title: string
  episodes: number
}

export default function DoctorCuratedItem({ title, episodes }: DoctorCuratedProps) {
  return (
    <TouchableOpacity style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.episodes}>{episodes} episodes</Text>
      <Text style={styles.arrow}>›</Text>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.background,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginHorizontal: 16,
    marginVertical: 8,
    borderWidth: 1,
    borderColor: Colors.borderColor,
  },
  title: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  episodes: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  arrow: {
    fontSize: 18,
    color: Colors.textSecondary,
    marginTop: 4,
  },
})
