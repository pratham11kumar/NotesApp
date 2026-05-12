import React, { useState } from "react"

import {
  View,
  Text,
  StyleSheet,
  TextInput,
  Pressable,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ImageBackground,
  useColorScheme,
} from "react-native"

import { colors } from "../../src/style/theme"

const NoteEditorScreen = () => {
  const systemTheme = useColorScheme()

  const isDark = systemTheme === "dark"

  const theme = isDark
    ? colors.dark
    : colors.light

  const [title, setTitle] = useState("")
  const [content, setContent] = useState("")

  return (
    <SafeAreaView
      style={[
        styles.container,
        { backgroundColor: theme.background },
      ]}
    >
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={
          Platform.OS === "ios"
            ? "padding"
            : "height"
        }
      >
        <ImageBackground
          source={{
            uri:
              "https://images.unsplash.com/photo-1517842645767-c639042777db",
          }}
          style={styles.header}
          imageStyle={styles.headerImage}
        >
          <View style={styles.overlay}>
            <Pressable style={styles.backButton}>
              <Text style={styles.buttonText}>
                Back
              </Text>
            </Pressable>

            <Pressable style={styles.saveButton}>
              <Text style={styles.buttonText}>
                Save
              </Text>
            </Pressable>
          </View>
        </ImageBackground>

        <View style={styles.editorContainer}>
          <TextInput
            placeholder="Note title"
            placeholderTextColor={theme.subText}
            value={title}
            onChangeText={setTitle}
            style={[
              styles.titleInput,
              {
                color: theme.text,
                borderBottomColor: theme.border,
              },
            ]}
          />

          <TextInput
            multiline
            textAlignVertical="top"
            placeholder="Write your note..."
            placeholderTextColor={theme.subText}
            value={content}
            onChangeText={setContent}
            style={[
              styles.contentInput,
              {
                color: theme.text,
              },
            ]}
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  )
}

export default NoteEditorScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  header: {
    height: 220,
    justifyContent: "flex-end",
  },

  headerImage: {
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },

  overlay: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingBottom: 20,
  },

  backButton: {
    backgroundColor: "rgba(0,0,0,0.5)",
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 12,
  },

  saveButton: {
    backgroundColor: "#6366F1",
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 12,
  },

  buttonText: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 15,
  },

  editorContainer: {
    flex: 1,
    padding: 20,
  },

  titleInput: {
    fontSize: 28,
    fontWeight: "700",
    borderBottomWidth: 1,
    paddingBottom: 14,
    marginBottom: 20,
  },

  contentInput: {
    flex: 1,
    fontSize: 18,
    lineHeight: 30,
  },
})