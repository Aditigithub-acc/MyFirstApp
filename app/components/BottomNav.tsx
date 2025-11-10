import { View, TouchableOpacity, Text, StyleSheet } from "react-native"
import { Colors } from "../../constants/Colors" 

type BottomNavProps = {
  activeTab: string
  setActiveTab: (tab: string) => void
}

export default function BottomNav({ activeTab, setActiveTab }: BottomNavProps) {
  const tabs = [
    { name: "home", label: "Home", icon: "🏠" },
    { name: "library", label: "Library", icon: "📚" },
    { name: "playlists", label: "Playlists", icon: "🎵" },
    { name: "profile", label: "Profile", icon: "👤" },
  ]

  return (
    <View style={styles.container}>
      {tabs.map((tab) => (
        <TouchableOpacity
          key={tab.name}
          onPress={() => setActiveTab(tab.name)}
          style={[styles.tab, activeTab === tab.name && styles.activeTab]}
        >
          <Text style={styles.icon}>{tab.icon}</Text>
          <Text style={[styles.label, activeTab === tab.name && styles.activeLabel]}>{tab.label}</Text>
        </TouchableOpacity>
      ))}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    borderTopWidth: 1,
    borderTopColor: Colors.borderColor,
    backgroundColor: Colors.background,
    paddingVertical: 8,
  },
  tab: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 8,
  },
  activeTab: {
    borderTopWidth: 3,
    borderTopColor: Colors.primary,
    marginTop: -8,
    paddingTop: 5,
  },
  icon: {
    fontSize: 20,
    marginBottom: 4,
  },
  label: {
    fontSize: 11,
    color: Colors.textSecondary,
    fontWeight: "500",
  },
  activeLabel: {
    color: Colors.primary,
  },
})
