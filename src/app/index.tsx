import React, { useState } from "react";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  Pressable,
  Switch,
  KeyboardAvoidingView,
  Platform,
  ImageBackground,
  ScrollView,
} from "react-native";

type Note = {
  id: string;
  title: string;
  content: string;
  date: string;
};

export default function NotesApp() {
  const [darkMode, setDarkMode] = useState(false);
  const [search, setSearch] = useState("");
  const [showEditor, setShowEditor] = useState(false);

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const [notes, setNotes] = useState<Note[]>([]);

  const bgColor = darkMode ? "#121212" : "#F5F5F5";
  const cardColor = darkMode ? "#1E1E1E" : "#FFFFFF";
  const textColor = darkMode ? "#FFFFFF" : "#000000";

  const filteredNotes = notes.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  const handleSave = () => {
    if (!title.trim() || !content.trim()) return;

    const newNote: Note = {
      id: Date.now().toString(),
      title,
      content,
      date: new Date().toLocaleDateString(),
    };

    setNotes([newNote, ...notes]);

    setTitle("");
    setContent("");
    setShowEditor(false);
  };

  // =========================
  // NOTE EDITOR SCREEN
  // =========================
 if (showEditor) {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 40 : 0}
      >
        <ScrollView contentContainerStyle={{ flexGrow: 1 }} keyboardShouldPersistTaps="handled">
          <ImageBackground
            source={require("../../assets/images/diary.jpeg")}
            style={styles.headerImage}
          />

          <Text style={styles.headerTitle}>Create Note</Text>

          <View style={styles.editorContainer}>
            <TextInput
              placeholder="Enter Note Title"
              value={title}
              onChangeText={setTitle}
              style={styles.titleInput}
            />

            <TextInput
              placeholder="Write your note..."
              multiline
              value={content}
              onChangeText={setContent}
              style={styles.contentInput}
            />

            <Pressable
              style={styles.saveButton}
              onPress={handleSave}
            >
              <Text style={styles.saveText}>Save Note</Text>
            </Pressable>

            <View>
              <Pressable
                style={styles.backBtn}
                onPress={() => setShowEditor(false)}
              >
                <Text style={styles.backText}>← </Text>
              </Pressable>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

  // =========================
  // NOTES LIST SCREEN
  // =========================
  return (
    <SafeAreaView
      style={[
        styles.container,
        { backgroundColor: bgColor },
      ]}
    >
      <View style={styles.topRow}>
        <Text
          style={[
            styles.appTitle,
            { color: textColor },
          ]}
        >
          My Notes
        </Text>

        <Switch
          value={darkMode}
          onValueChange={() =>
            setDarkMode(!darkMode)
          }
        />
      </View>

      <TextInput
        placeholder="Search Notes..."
        placeholderTextColor={
          darkMode ? "#999" : "#666"
        }
        value={search}
        onChangeText={setSearch}
        style={[
          styles.searchInput,
          {
            backgroundColor: cardColor,
            color: textColor,
          },
        ]}
      />

      <Pressable
        style={styles.addButton}
        onPress={() => setShowEditor(true)}
      >
        <Text style={styles.addButtonText}>
          + Create New Note
        </Text>
      </Pressable>

      <FlatList
        data={filteredNotes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Pressable
            style={[
              styles.card,
              { backgroundColor: cardColor },
            ]}
          >
            <Text
              style={[
                styles.cardTitle,
                { color: textColor },
              ]}
            >
              {item.title}
            </Text>

            <Text
              numberOfLines={2}
              style={{ color: textColor }}
            >
              {item.content}
            </Text>

            <Text style={styles.date}>
              {item.date}
            </Text>
          </Pressable>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  topRow: {
    marginTop: 60,
    paddingHorizontal: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  appTitle: {
    fontSize: 28,
    fontWeight: "bold",
  },

  searchInput: {
    margin: 20,
    padding: 14,
    borderRadius: 12,
  },

  addButton: {
    backgroundColor: "#6c8cbd",
    marginHorizontal: 20,
    marginBottom: 15,
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
  },

  addButtonText: {
    color: "#fff",
    fontWeight: "bold",
  },

  card: {
    marginHorizontal: 20,
    marginBottom: 12,
    padding: 15,
    borderRadius: 15,
    elevation: 3,
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 5,
  },

  date: {
    marginTop: 8,
    color: "gray",
    fontSize: 12,
  },

  headerImage: {
    height: 220,
    justifyContent: "flex-end",
    padding: 20,
  },

  backBtn: {
    // position: "absolute",
    // top: 50,
    // left: 20,
    // backgroundColor: "rgba(0,0,0,0.5)",
    // paddingHorizontal: 112,
    // paddingVertical: 8,
    // borderRadius: 8,
    
    marginTop: 20,      // Save button se gap
  marginBottom: 30,   // Bottom se gap

  width: 145,
  height: 45,
  borderRadius: 13.5,

  backgroundColor: "#6c8cbd",

  justifyContent: "center",
  alignItems: "center",

  alignSelf: "center",


  },

  backText: {
    color: "#fff",
    fontWeight: "bold",
  },

  headerTitle: {
    color: "#6c8cbd",
    fontSize: 28,
    fontWeight: "bold",
    justifyContent:'center',
    textAlign:'center',
    marginTop:10
    
  },

  editorContainer: {
    padding: 20,
  },

  titleInput: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
  },

  contentInput: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
    height: 220,
    textAlignVertical: "top",
    marginBottom: 20,
  },

  saveButton: {
    backgroundColor: "#6c8cbd",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
  },

  saveText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});