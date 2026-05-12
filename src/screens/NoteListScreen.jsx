import React, { useState } from "react"

import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TextInput,
  FlatList,
  useColorScheme,
  useWindowDimensions,
} from "react-native"

import { notes } from "../data/notes"
import NoteCard from "../components/NoteCard"
import ThemeToggle from "../components/ThemeToggle"
import { colors } from "../style/theme"

const NoteListScreen = () => {
  const systemTheme = useColorScheme()

  const [isDark, setIsDark] = useState(
    systemTheme === "dark"
  )

  const [search, setSearch] = useState("")

  const theme = isDark
    ? colors.dark
    : colors.light

  const { width } = useWindowDimensions()

  const filteredNotes = notes.filter((note) =>
    note.title
      .toLowerCase()
      .includes(search.toLowerCase())
  )

  const numColumns = width > 700 ? 2 : 1

  return (
    <SafeAreaView
      style={[
        styles.container,
        {
          backgroundColor: theme.background,
        },
      ]}
    >
      <View style={styles.header}>
        <Text
          style={[
            styles.heading,
            { color: theme.text },
          ]}
        >
          My Notes
        </Text>

        <ThemeToggle
          isDark={isDark}
          toggleTheme={() =>
            setIsDark(!isDark)
          }
          theme={theme}
        />
      </View>

      <TextInput
        placeholder="Search notes..."
        placeholderTextColor={theme.subText}
        value={search}
        onChangeText={setSearch}
        style={[
          styles.searchInput,
          {
            backgroundColor: theme.input,
            color: theme.text,
            borderColor: theme.border,
          },
        ]}
      />

      <FlatList
        data={filteredNotes}
        keyExtractor={(item) => item.id}
        numColumns={numColumns}
        renderItem={({ item }) => (
          <NoteCard
            item={item}
            theme={theme}
            isDark={isDark}
          />
        )}
      />
    </SafeAreaView>
  )
}

export default NoteListScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 18,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },

  heading: {
    fontSize: 30,
    fontWeight: "700",
  },

  searchInput: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 14,
    marginBottom: 20,
    fontSize: 16,
  },
})