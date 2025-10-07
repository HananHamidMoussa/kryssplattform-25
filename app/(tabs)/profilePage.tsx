import { View, Text, TextInput, StyleSheet, Button, Touchable, TouchableOpacity,} from "react-native";
import React, {useState} from "react";
import { Background } from "@react-navigation/elements";

export default function ProfilePage() {
  //Veridene for inputene 
  const [name, setName] = useState("");
  const [gender, setGender] = useState("");
  const [bio, setBio] = useState("");
  const [image, setImage] = useState("");

  //lagring av profilinfo
  const handleSave = () => {
    console.log("Saving profileproperties: name, gender, bio & image", {name, gender, bio, image})

    //lagre localstorage her senere 
  };



  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create your profile</Text>

      <View style={styles.card}>
        <TextInput
          style={styles.input}
          placeholder="Navn"
          value={name}
          onChangeText={setName}
        />
        <TextInput
          style={styles.input}
          placeholder="Gender"
          value={gender}
          onChangeText={setGender}
        />
        <TextInput
          style={styles.input}
          placeholder="Biography"
          value={bio}
          onChangeText={setBio}
        />
        <TextInput
          style={styles.input}
          placeholder="Image URL"
          value={image}
          onChangeText={setImage}
        />
        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <Text style={styles.saveButtonText}>Save Profile</Text>
        </TouchableOpacity>

      </View>
    </View>
  );
}



const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "flex-start",
    alignItems: "center",
    padding: 40,

  },
  title: {
    marginTop: 10,
    fontSize: 24, 
    fontWeight: "bold",
    marginBottom: 20,
  },
  input: {
    padding: 5,
    borderWidth: 2,
    marginBottom: 15,
    borderColor: "#4684ee6e",
    borderRadius: 2,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 20,
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
    alignSelf: "center",
    width: "100%",
    maxWidth: 350,
  },
  saveButton: {
    backgroundColor: "#2e7f09c1",
    marginTop: 10,
    borderRadius: 4,
    padding: 14,
    flex: 1,
    width: "50%",
    alignSelf: "center"

  },
  saveButtonText: {
    alignSelf: "center",
    
  }

});