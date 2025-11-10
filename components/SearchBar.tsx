import { View, TextInput, StyleSheet } from "react-native"
import { Colors } from "../constants/Colors"

export default function SearchBar({ placeholder = "Search..." }) {
  return (
    <View style={styles.container}>
      <TextInput style={styles.input} placeholder={placeholder} placeholderTextColor={Colors.textSecondary} />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 16,
    marginVertical: 12,
  },
  input: {
    backgroundColor: Colors.lightGray,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 14,
    color: Colors.textPrimary,
  },
})
