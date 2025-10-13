// components/HashtagInput.tsx 
import React, { useState } from "react";
import { View, Text, TextInput, Pressable } from "react-native";

type HashtagInputProps = {
  onUpdate: (hashtags: string[]) => void;
};

const HashtagInput = ({ onUpdate }: HashtagInputProps) => {
  const [hashtagText, setHashtagText] = useState("");
  const [hashtags, setHashtags] = useState<string[]>([]);

  const addHashtag = () => {
    const trimmed = hashtagText.trim();
    if (!trimmed) return;

    const newHashtag = trimmed.startsWith("#") ? trimmed : `#${trimmed}`;
    if (hashtags.includes(newHashtag)) {
      setHashtagText("");
      return;
    }

    const updatedHashtags = [...hashtags, newHashtag];
    setHashtags(updatedHashtags);
    onUpdate(updatedHashtags); // notify parent form
    setHashtagText("");
  };

  const removeHashtag = (tag: string) => {
    const updatedHashtags = hashtags.filter((h) => h !== tag);
    setHashtags(updatedHashtags);
    onUpdate(updatedHashtags);
  };

  return (
    <View className="mb-6">
      <Text className="text-gray-700 font-semibold mb-1">Hashtags</Text>

      <View className="flex-row items-center gap-2">
        <TextInput
          value={hashtagText}
          onChangeText={setHashtagText}
          placeholder="#kultur #natur #mat"
          className="flex-1 border border-gray-300 rounded-lg p-3 bg-gray-50"
        />
        <Pressable
          onPress={addHashtag}
          className="bg-blue-500 px-4 py-3 rounded-lg"
        >
          <Text className="text-white font-bold">Add</Text>
        </Pressable>
      </View>

      <View className="flex-row flex-wrap mt-3">
        {hashtags.map((tag) => (
          <Pressable
            key={tag}
            onPress={() => removeHashtag(tag)}
            className="bg-blue-100 px-3 py-1 rounded-full mr-2 mb-2"
          >
            <Text className="text-blue-700 font-medium">{tag}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
};

export default HashtagInput;
