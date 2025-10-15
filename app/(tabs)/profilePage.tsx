import { View, Text, TextInput, StyleSheet, Button, Touchable, TouchableOpacity,} from "react-native";
import React, {useEffect, useState} from "react";
import { Picker } from '@react-native-picker/picker';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function ProfilePage() {
  //Veridene for inputene 
  const [name, setName] = useState("");
  const [gender, setGender] = useState("");
  const [bio, setBio] = useState("");
  const [image, setImage] = useState("");

  //Håndtering av profilbruker + lagrer profil
  const handleSave = async () => {
    const profile = {
      name, gender, bio, image,
    };
    console.log("Saving profile: name, gender, bio & image", {name, gender, bio, image});

    try {
      await AsyncStorage.setItem("Profile", JSON.stringify(profile));

      //Går i 0 etter å ha lagret
      setName("");
      setGender("");
      setBio("");
      setImage("");
    } catch (error) {
      console.error("Problems with saving profile", error);
    }
  };

    //For at data skal hentes for lasting av lagret profil
    useEffect(() => {
      const loadProfile = async () => {
        try {
          const storedProfile = await AsyncStorage.getItem("Profile");
          if (storedProfile) {
            const parsed = JSON.parse(storedProfile);
            setName(parsed.name || "");
            setGender(parsed.gender || "");
            setBio(parsed.bio || "");
            setImage(parsed.image || "");
            console.log("Downloaded from AyncStorage:", parsed);
          }
        } catch(error) {
          console.error("Problems when loading profile", error);
        }
      };
      loadProfile();
    }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create your profile</Text>

      <View style={styles.card}>
        <TextInput
          style={styles.input}
          placeholder="Name"
          value={name}
          onChangeText={setName}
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

         <View style={styles.picker}>
        <Picker
          selectedValue={gender}
          onValueChange={(itemValue) => setGender(itemValue)}
        >
          <Picker.Item label="Gender" value="" />
          <Picker.Item label="Male" value= "male"/>
          <Picker.Item label="Female" value="female"/>
          <Picker.Item label="Other" value="other"/>
        </Picker>
      </View>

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
    width: "50%",
    alignSelf: "center"
  },
  saveButtonText: {
    fontWeight: "bold",
    alignSelf: "center",
    color: "#ffffffff",
    
  },
  picker: {
    width: '100%',
    marginBottom: 10,
    //borderColor: "#4684ee6e",
    //borderWidth: 2,
  },

});