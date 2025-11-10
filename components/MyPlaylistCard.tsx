import { View, Text, StyleSheet } from "react-native"
import { Colors } from "../constants/Colors"

type PlaylistProps = {
  title: string
  episodes: number
  date: string
  icon: string
}

export default function MyPlaylistCard({ title, episodes, date, icon }: PlaylistProps) {
  return (
    <View style={styles.container}>
      <View style={styles.iconContainer}>
        <Text style={styles.icon}>{icon}</Text>
      </View>
      <View style={styles.content}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.episodes}>{episodes} Episodes</Text>
        <Text style={styles.date}>{date}</Text>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.background,
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 8,
    flexDirection: "row",
    borderWidth: 1,
    borderColor: Colors.borderColor,
  },
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 8,
    backgroundColor: Colors.lightGray,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  icon: {
    fontSize: 24,
  },
  content: {
    flex: 1,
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
  date: {
    fontSize: 11,
    color: Colors.textSecondary,
    marginTop: 2,
  },
})
