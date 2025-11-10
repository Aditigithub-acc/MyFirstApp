import { ScrollView, View, Text, StyleSheet } from "react-native"
import SearchBar from "../../components/SearchBar"
import MyPlaylistCard from "../../components/MyPlaylistCard"
import DoctorCuratedItem from "../../components/DoctorCuratedItem"
import { myPlaylistsData, doctorCuratedData } from "../../constants/Data"
import { Colors } from "../../constants/Colors"

export default function PlaylistsScreen() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Playlists</Text>
      <Text style={styles.subtitle}>Personalized audio-care plans, curated by you</Text>

      <SearchBar placeholder="Search for name, symptom or condition..." />

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>My Playlists (2)</Text>
        <Text style={styles.seeAll}>See all</Text>
      </View>
      {myPlaylistsData.map((playlist) => (
        <MyPlaylistCard
          key={playlist.id}
          title={playlist.title}
          episodes={playlist.episodes}
          date={playlist.date}
          icon={playlist.icon}
        />
      ))}

      <View style={styles.createContainer}>
        <Text style={styles.createText}>+ Create new custom playlist</Text>
      </View>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Doctor-Curated Playlists (12)</Text>
        <Text style={styles.seeAll}>See all</Text>
      </View>
      {doctorCuratedData.map((item) => (
        <DoctorCuratedItem key={item.id} title={item.title} episodes={item.episodes} />
      ))}

      <View style={{ height: 20 }} />
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: Colors.textPrimary,
    marginHorizontal: 16,
    marginTop: 16,
  },
  subtitle: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginHorizontal: 16,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: Colors.textPrimary,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginHorizontal: 16,
    marginTop: 16,
  },
  seeAll: {
    fontSize: 12,
    color: Colors.primary,
    fontWeight: "600",
  },
  createContainer: {
    marginHorizontal: 16,
    marginVertical: 12,
    paddingVertical: 12,
    borderWidth: 2,
    borderStyle: "dashed",
    borderColor: Colors.borderColor,
    borderRadius: 8,
    alignItems: "center",
  },
  createText: {
    fontSize: 14,
    color: Colors.textSecondary,
    fontWeight: "500",
  },
})
