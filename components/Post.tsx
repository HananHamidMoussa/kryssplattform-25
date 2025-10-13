import { View, Text, Pressable, Image } from "react-native";
import { AntDesign } from "@expo/vector-icons";
import { Link } from "expo-router";
import { PostData } from "@/utils/postData";
import React from "react";


type PostProps = {
  postData: PostData;
  toggleLike: (id: string) => void;
};

export default function Post({ postData, toggleLike }: PostProps) {

  // Post component displays individual post with title, description, hashtags, author, and like button.
  // Note that Tailwind utility classes are used for styling.
  return (
    <View className="bg-white rounded-2xl mb-5 shadow-md overflow-hidden">
      {/* Content */}
      <View className="px-4 pt-4">
        {/* Title + description wrapped in Link */}
        <Link
          href={{
            pathname: "/postDetails/[id]",
            params: { id: postData.id },
          }}
          className="flex-1"
        >
          <View>
            <Text className="text-xl font-extrabold text-gray-800">
              {postData.title}
            </Text>
            <Text className="text-sm text-gray-600 mt-1 leading-snug">
              {postData.description}
            </Text>
          </View>
        </Link>

        {/* Like button */}
        <Pressable
          onPress={() => toggleLike(postData.id)}
          className="self-end mt-3 active:scale-95"
        >
          <AntDesign
            name="smile"
            size={28}
            color={postData.isLiked ? "#0ea5e9" : "gray"}
          />
        </Pressable>
      </View>

      {/* Footer */}
      <View className="flex-row justify-between items-center px-4 py-3 border-t border-gray-100 bg-gray-50">
        <View className="flex-row flex-wrap mb-3">
          {postData?.hashtags?.map((tag: string, i: number) => (
            <Text
              key={i}
              className="text-xs bg-sky-100 text-sky-700 px-2 py-1 rounded-full mr-2 mb-2"
            >
              {tag}
            </Text>
          ))}
        </View>


        <Text className="text-xs text-gray-500 italic underline">
          {postData.author}
        </Text>
      </View>
    </View>
  );
}
