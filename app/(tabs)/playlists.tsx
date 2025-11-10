
import { View, Text, ScrollView, StyleSheet } from "react-native"
import SearchBar from "../../components/SearchBar"
import MyPlaylistCard from "../../components/MyPlaylistCard"
import DoctorCuratedItem from "../../components/DoctorCuratedItem"
import { myPlaylistsData, doctorCuratedData } from "../../constants/Data"

export default function PlaylistsScreen() {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Text style={styles.title}>Playlists</Text>
      <Text style={styles.subtitle}>Personalized audio-care plans, curated by you</Text>
      <SearchBar />

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>My Playlists (10)</Text>
          <Text style={styles.seeAll}>See all</Text>
        </View>
        <View style={styles.playlistGrid}>
          {myPlaylistsData.map((playlist) => (
            <MyPlaylistCard
              key={playlist.id}
              title={playlist.title}
              episodes={playlist.episodes}
              date={playlist.date}
              icon={playlist.icon}
            />
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Doctor-Curated Playlists (12)</Text>
          <Text style={styles.seeAll}>See all</Text>
        </View>
        {doctorCuratedData.map((item) => (
          <DoctorCuratedItem key={item.id} title={item.title} episodes={item.episodes} />
        ))}
      </View>

      <View style={{ height: 30 }} />
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingTop: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#000",
    paddingHorizontal: 16,
  },
  subtitle: {
    fontSize: 14,
    color: "#666",
    paddingHorizontal: 16,
    marginTop: 4,
    marginBottom: 16,
  },
  section: {
    paddingHorizontal: 16,
    marginTop: 20,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#000",
  },
  seeAll: {
    fontSize: 14,
    color: "#4A90E2",
    fontWeight: "500",
  },
  playlistGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 12,
  },
})
