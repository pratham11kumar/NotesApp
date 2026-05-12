import React from "react"

import NotesListScreen from "../../src/screens/NoteListScreen"
import NoteEditorScreen from "../../src/screens/NoteEditorScreen"

const showEditor = false

const Index = () => {
  return showEditor ? (
    <NoteEditorScreen />
  ) : (
    <NotesListScreen />
  )
}

export default Index