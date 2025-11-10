
import { ScrollView, View, Text, StyleSheet } from "react-native"
import Header from "../../components/Header"
import HeroSection from "../components/HeroSection"
import SearchWithSuggestion from "../../components/SearchWithSuggestion"
import CategoryCard from "../../components/CategoryCard"
import MyPlaylistCard from "../../components/MyPlaylistCard"
import DoctorCuratedItem from "../../components/DoctorCuratedItem"
import { categoriesData, myPlaylistsData, doctorCuratedData } from "../../constants/Data"
import * as ColorsModule from "../../constants/Colors"

const Colors = (ColorsModule as any)?.Colors ?? (ColorsModule as any)?.default ?? (ColorsModule as any)


export default function HomeScreen() {
  return (
    <ScrollView style={styles.container}>
      <Header />
      <HeroSection />
      <SearchWithSuggestion placeholder="Search for symptom or condition..." />

      <Text style={styles.sectionTitle}>Browse by category</Text>
      <View style={styles.categoriesContainer}>
        {categoriesData.map((category) => (
          <CategoryCard key={category.id} title={category.title} icon={category.icon} color={category.color} />
        ))}
      </View>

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
    backgroundColor: (Colors && Colors.background) ?? "#fff",
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: (Colors && Colors.textPrimary) ?? "#000",
    marginHorizontal: 16,
    marginVertical: 12,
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
    color: (Colors && Colors.primary) ?? "#4A90E2",
    fontWeight: "600",
  },
  categoriesContainer: {
    flexDirection: "row",
    paddingHorizontal: 8,
    marginBottom: 16,
  },
})