#  Notes App UI – React Native + Expo

A clean and modern Notes App UI built using React Native and Expo.
This project focuses on responsive mobile UI design, dark/light theme support, clean layouts, and proper usage of React Native core components.

---

#  Features

##  Notes Listing Screen

* Display notes using `FlatList`
* Search/filter notes using `TextInput`
* Responsive note cards
* `Pressable` note cards
* Dark/Light mode toggle using `Switch`
* Clean typography and spacing

---

##  Note Editor Screen

* Title input field
* Multiline content editor
* `KeyboardAvoidingView` support
* `ImageBackground` header
* Save and Back buttons using `Pressable`
* Comfortable writing layout

---

#  Theme Support

Implemented using:

* `useColorScheme()`

Supports:

* Dark Mode
* Light Mode

---

#  Responsive Design

Implemented using:

* `useWindowDimensions()`

Optimized for:

* Phones
* Tablets
* Different screen sizes

---

#  React Native Components Used

* `View`
* `Text`
* `FlatList`
* `TextInput`
* `Pressable`
* `Switch`
* `SafeAreaView`
* `KeyboardAvoidingView`
* `ImageBackground`
* `ScrollView`

---

#  Hooks Used

* `useState()`
* `useColorScheme()`
* `useWindowDimensions()`

---

#  Styling

* `StyleSheet.create()`
* `StyleSheet.compose()`
* Responsive spacing
* Modern card UI
* Clean visual hierarchy

---

#  Folder Structure

```bash
src/
│
├── app/
│   └── index.tsx
│
├── components/
│   ├── NoteCard.jsx
│   └── ThemeToggle.jsx
│
├── data/
│   └── notes.js
│
├── screens/
│   ├── NoteListScreen.jsx
│   └── NoteEditorScreen.jsx
│
├── style/
│   └── theme.js
```

---

#  Run Locally

## Install Dependencies

```bash
npm install
```

## Start Expo

```bash
npx expo start
```

---

#  Additional UI Enhancements

* Smooth press feedback
* Responsive note grid layout
* Modern dark theme colors
* Rounded card layouts
* Comfortable editor spacing
* Mobile-first responsive design

---

#  Demo

Add your demo video link here.

---

#  GitHub Repository

https://github.com/pratham11kumar/NotesApp

---

#  Built With

* React Native
* Expo
* JavaScript

