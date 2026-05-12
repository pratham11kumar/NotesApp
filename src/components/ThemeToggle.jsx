import React from "react"

import {
  View,
  Text,
  Switch,
  StyleSheet,
} from "react-native"

const ThemeToggle = ({
  isDark,
  toggleTheme,
  theme,
}) => {
  return (
    <View style={styles.container}>
      <Text
        style={[
          styles.text,
          { color: theme.text },
        ]}
      >
        {isDark ? "Dark" : "Light"}
      </Text>

      <Switch
        value={isDark}
        onValueChange={toggleTheme}
      />
    </View>
  )
}

export default ThemeToggle

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  text: {
    fontSize: 16,
    fontWeight: "600",
  },
})