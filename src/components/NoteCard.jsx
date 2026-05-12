import React from "react"
import {
  Pressable,
  Text,
  StyleSheet,
  View,
} from "react-native"

const NoteCard = ({ item, theme, isDark }) => {
  const composedCard = StyleSheet.compose(
    styles.card,
    isDark && styles.darkCard
  )

  return (
    <Pressable
      style={({ pressed }) => [
        composedCard,
        pressed && styles.pressed,
      ]}
    >
      <Text style={[styles.title, { color: theme.text }]}>
        {item.title}
      </Text>

      <Text
        numberOfLines={2}
        style={[styles.preview, { color: theme.subText }]}
      >
        {item.preview}
      </Text>

      <View style={styles.footer}>
        <Text style={[styles.date, { color: theme.subText }]}>
          {item.date}
        </Text>
      </View>
    </Pressable>
  )
}

export default NoteCard

const styles = StyleSheet.create({
  card: {
    padding: 18,
    borderRadius: 20,
    marginBottom: 16,
    backgroundColor: "#FFFFFF",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },

  darkCard: {
    backgroundColor: "#1E1E1E",
  },

  pressed: {
    opacity: 0.7,
    transform: [{ scale: 0.98 }],
  },

  title: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 10,
  },

  preview: {
    fontSize: 15,
    lineHeight: 22,
  },

  footer: {
    marginTop: 16,
    alignItems: "flex-end",
  },

  date: {
    fontSize: 13,
  },
})