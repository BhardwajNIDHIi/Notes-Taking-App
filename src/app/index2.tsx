import React, { useEffect, useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  View,
  Pressable,
  KeyboardAvoidingView,
  ScrollView,
  FlatList,
  Platform,
} from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { ImageBackground } from "react-native";

type Note = {
  id: string;
  title: string;
  note: string;
  date: string;
};

const Index = () => {
  const [title, setTitle] = useState("");
  const [note, setNote] = useState("");
  const [notes, setNotes] = useState<Note[]>([]);
  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState<string | null>(null);

  useEffect(() => {
    loadNotes();
  }, []);

  // LOAD NOTES
  const loadNotes = async () => {
    try {
      const data = await AsyncStorage.getItem("notes");

      if (data) {
        const parsed: Note[] = JSON.parse(data);
        setNotes(parsed);
      }
    } catch (error) {
      console.log("Error loading notes:", error);
    }
  };

  // SAVE TO STORAGE
  const saveToStorage = async (newNotes: Note[]) => {
    try {
      await AsyncStorage.setItem("notes", JSON.stringify(newNotes));
      setNotes(newNotes);
    } catch (error) {
      console.log("Error saving notes:", error);
    }
  };

  // SAVE OR UPDATE
  const handleSave = () => {
    if (!title.trim() || !note.trim()) return;

    if (editId) {
      const updated = notes.map((item) =>
        item.id === editId
          ? {
              ...item,
              title,
              note,
            }
          : item
      );

      saveToStorage(updated);
      setEditId(null);
    } else {
      const newNote: Note = {
        id: Date.now().toString(),
        title,
        note,
        date: new Date().toLocaleString(),
      };

      saveToStorage([...notes, newNote]);
    }

    setTitle("");
    setNote("");
  };

  // DELETE
  const handleDelete = (id: string) => {
    const filtered = notes.filter((item) => item.id !== id);
    saveToStorage(filtered);
  };

  // EDIT
  const handleEdit = (item: Note) => {
    setTitle(item.title);
    setNote(item.note);
    setEditId(item.id);
  };

  // SEARCH
  const filteredNotes = notes.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView contentContainerStyle={styles.container}>

        <ImageBackground
        source={require('../../assets/images/diary.jpeg')}
        style={{
          height: 200,
  justifyContent: "flex-end",
  padding: 20,
  borderBottomLeftRadius: 25,
  borderBottomRightRadius: 25,
  overflow: "hidden",
        }}
        />
        {/* HEADER */}
        <View style={styles.header}>
          <Text style={{ fontSize: 24, fontWeight: "bold" }}>
            My Diary
          </Text>
        </View>

        {/* SEARCH */}
        <TextInput
          placeholder="Search notes..."
          value={search}
          onChangeText={setSearch}
          style={styles.search}
        />

        {/* TITLE */}
        <TextInput
          placeholder="Enter Title"
          value={title}
          onChangeText={setTitle}
          style={styles.titleInput}
        />

        {/* NOTE */}
        <TextInput
          placeholder="Add notes"
          multiline
          value={note}
          onChangeText={setNote}
          style={styles.noteInput}
        />

        {/* SAVE BUTTON */}
        <Pressable onPress={handleSave} style={styles.saveBtn}>
          <Text style={styles.saveText}>
            {editId ? "Update Note" : "Save Note"}
          </Text>
        </Pressable>

        {/* NOTES LIST */}
        <FlatList<Note>
          data={filteredNotes}
          keyExtractor={(item) => item.id}
          scrollEnabled={false}
          renderItem={({ item }) => (
            <Pressable
              onPress={() => handleEdit(item)}
              style={styles.card}
            >
              <Text style={styles.cardTitle}>{item.title}</Text>

              <Text numberOfLines={1}>
                {item.note}
              </Text>

              <Text style={{ fontSize: 12, marginTop: 5 }}>
                {item.date}
              </Text>

              <Pressable
                onPress={() => handleDelete(item.id)}
              >
                <Text
                  style={{
                    color: "red",
                    marginTop: 8,
                    fontWeight: "bold",
                  }}
                >
                  Delete
                </Text>
              </Pressable>
            </Pressable>
          )}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default Index;

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 15,
    backgroundColor: "#F5F5DC",
  },

  header: {
    padding: 15,
    alignItems: "center",
    marginBottom: 10,
  },

  search: {
    borderWidth: 1,
    padding: 10,
    borderRadius: 10,
    marginBottom: 10,
    backgroundColor: "#fff",
  },

  titleInput: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    borderBottomWidth: 1,
    marginBottom: 10,
  },

  noteInput: {
    borderWidth: 1,
    padding: 10,
    height: 120,
    borderRadius: 10,
    textAlignVertical: "top",
    marginBottom: 10,
    backgroundColor: "#fff",
  },

  saveBtn: {
    backgroundColor: "#86a6d6",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 15,
  },

  saveText: {
    color: "white",
    fontWeight: "bold",
  },

  card: {
    borderWidth: 1,
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
    backgroundColor: "white",
  },

  cardTitle: {
    fontWeight: "bold",
    fontSize: 16,
    marginBottom: 4,
  },
});