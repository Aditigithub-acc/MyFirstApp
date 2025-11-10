import { ScrollView, View, Text, StyleSheet } from "react-native"
import HeroSection from "../components/HeroSection"
import SearchBar from "../../components/SearchBar"
import CategoryCard from "../../components/CategoryCard"
import MyPlaylistCard from "../../components/MyPlaylistCard"
import DoctorCuratedItem from "../../components/DoctorCuratedItem"
import { categoriesData, myPlaylistsData, doctorCuratedData } from "../../constants/Data"

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <HeroSection />
      <SearchBar placeholder="Search for symptom or condition..." />

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Browse by category</Text>
        <View style={styles.categoryGrid}>
          {categoriesData.map((category) => (
            <CategoryCard 
              key={category.id} 
              title={category.title} 
              icon={category.icon} 
              color={category.color} 
            />
          ))}
        </View>
      </View>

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
          <DoctorCuratedItem 
            key={item.id} 
            title={item.title} 
            episodes={item.episodes} 
          />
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
  },
  section: {
    paddingHorizontal: 16,
    marginTop: 24,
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
  categoryGrid: {
    flexDirection: "row",
    marginTop: 12,
    marginHorizontal: -6, 
  },
  playlistGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 12,
    marginHorizontal: -8, 
  },
})