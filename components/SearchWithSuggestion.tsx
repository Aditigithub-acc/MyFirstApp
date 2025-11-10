import { View, TextInput, Text, StyleSheet, TouchableOpacity } from "react-native"
import { Colors } from "../constants/Colors"

export default function SearchWithSuggestions() {
  const suggestions = [
    { id: 1, label: "Asthma", color: "#FFD4B0" },
    { id: 2, label: "Chest pain", color: "#E8D4F8" },
    { id: 3, label: "Heart diseases", color: "#D4E8F8" },
  ]

  return (
    <View style={styles.container}>
      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.input}
          placeholder="Search for name, symptom or condition..."
          placeholderTextColor={Colors.textSecondary}
        />
      </View>

      <View style={styles.suggestionsContainer}>
        {suggestions.map((suggestion) => (
          <TouchableOpacity key={suggestion.id} style={[styles.suggestionPill, { backgroundColor: suggestion.color }]}>
            <Text style={styles.suggestionText}>• {suggestion.label}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    marginVertical: 16,
  },
  searchContainer: {
    marginBottom: 12,
  },
  input: {
    backgroundColor: Colors.lightGray,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 14,
    color: Colors.textPrimary,
  },
  suggestionsContainer: {
    flexDirection: "row",
    gap: 8,
    flexWrap: "wrap",
  },
  suggestionPill: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
  },
  suggestionText: {
    fontSize: 13,
    color: "#000",
    fontWeight: "500",
  },
})
