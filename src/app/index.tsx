import { ImageBackground } from 'expo-image';
import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, View, Platform, Pressable, KeyboardAvoidingView,ScrollView } from 'react-native';

const Index = () => {

  const [title, setTitle] = useState("");
  const [note, setNote] = useState("");

  const handleSave = () => {
    console.log("Title:", title);
    console.log("Note:", note);
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }}
    
      behavior={Platform.OS === "ios" ? "padding" : "height"}
  
    >
<ScrollView contentContainerStyle={styles.container}>
      <ImageBackground
      source={require("../../assets/images/diary.jpeg")}
      style={{
        height: 200,
  justifyContent: "flex-end",
  padding: 20,
  borderBottomLeftRadius: 25,
  borderBottomRightRadius: 25,
  overflow: "hidden",
  borderTopLeftRadius:25,
  borderTopRightRadius:25
      }}
      />

      {/* TITLE INPUT */}
      <TextInput
        placeholder="Enter Title"
        value={title}
        onChangeText={setTitle}
        style={{
          fontSize: 35,
          fontWeight: 'bold',
          marginBottom: 30,
          textAlign: 'center',
          borderBottomWidth: 1,
          borderColor: "#ccc",
          marginTop:20
        }}
      />

      {/* NOTES INPUT */}

      <TextInput
        placeholder="Add notes"
        multiline={true}
        value={note}
        onChangeText={setNote}
        style={{
          borderWidth: 1,
          borderColor: "#791313",
          padding: 12,
          borderRadius: 10,
          marginBottom: 25,
          height: 220,
          textAlignVertical: "top",
          width: "100%",
        }}
      />

      {/* SAVE BUTTON */}
      <Pressable
        onPress={handleSave}
        style={styles.saveBtn}
      >
        <Text style={styles.saveText}>Save</Text>
      </Pressable>
</ScrollView>
    </KeyboardAvoidingView>
  );
};

export default Index;

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 15,
    backgroundColor:"#F5F5DC"
  },

  saveBtn: {
    backgroundColor: "#86a6d6",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
  },

  saveText: {
    color: "white",
    fontWeight: "bold",
  }
});