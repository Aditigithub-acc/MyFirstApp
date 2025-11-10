"use client"

import { useState } from "react"
import { View } from "react-native"
import HomeScreen from "./screens/HomeScreen"
import PlaylistsScreen from "./screens/PlaylistsScreen"
import LibraryScreen from "./screens/LibraryScreen"
import ProfileScreen from "./screens/ProfileScreen"
import BottomNav from "./components/BottomNav"

export default function App() {
  const [activeTab, setActiveTab] = useState("home")

  const renderScreen = () => {
    switch (activeTab) {
      case "home":
        return <HomeScreen />
      case "library":
        return <LibraryScreen />
      case "playlists":
        return <PlaylistsScreen />
      case "profile":
        return <ProfileScreen />
      default:
        return <HomeScreen />
    }
  }

  return (
    <View style={{ flex: 1 }}>
      {renderScreen()}
      <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
    </View>
  )
}
