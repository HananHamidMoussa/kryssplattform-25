import { Stack, useLocalSearchParams } from "expo-router";
import { Text, View, Image, ScrollView } from "react-native";
import { useState, useEffect } from "react";
import { PostData } from "../../utils/postData";
import * as postApi from "@/api/postApi";

export default function PostDetails() {
// Extracts the id from the URL (e.g. /postDetails/[id]).
// post state stores the data for the specific post to display.
  const { id } = useLocalSearchParams();
  const [post, setPost] = useState<PostData | null>(null);


  useEffect(() => {
// useEffect hook runs when id changes.
    const fetchPostFromBackend = async () => {
      const backendPost = await postApi.getPostById(id as string);
      if (backendPost) {
        setPost(backendPost);
      }
    };

    fetchPostFromBackend();
  }, [id]);

  return (
    <View className="flex-1 bg-gray-50">
      <Stack.Screen
        options={{
          headerTitle: () => (
            <Text className="text-lg font-semibold">PostDetaljer</Text>
          ),
        }}
      />

    <ScrollView contentContainerClassName="p-5">
      {/* Post content */}
      <View className="bg-white rounded-2xl shadow-md p-6 mb-6">
        {/* Title */}
        <Text className="text-3xl font-extrabold text-gray-900 mb-3">
          {post?.title}
        </Text>

        {/* Description */}
        <Text className="text-base text-gray-700 leading-relaxed mb-4">
          {post?.description}
        </Text>

        {/* Hashtags as pills */}
        <View className="flex-row flex-wrap mb-3">
          {post?.hashtags?.map((tag: string, i: number) => (
            <Text
              key={i}
              className="text-xs bg-sky-100 text-sky-700 px-2 py-1 rounded-full mr-2 mb-2"
            >
              {tag}
            </Text>
          ))}
        </View>

        {/* Divider */}
        <View className="h-[1px] bg-gray-200 my-3" />

        {/* Author */}
        <Text className="text-sm text-gray-500 italic underline">
          {post?.author}
        </Text>
      </View>

      {/* Images */}
      {post?.images && post.images.length > 0 ? (
        <View>
          <ScrollView
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            className="w-full h-80 rounded-xl overflow-hidden shadow-md"
          >
            {post.images.map((uri: string, index: number) => (
              <Image
                key={index}
                source={{ uri }}
                className="w-96 h-80"
                resizeMode="cover"
              />
            ))}
          </ScrollView>

        </View>
      ) : (
        <Text className="mt-5 text-gray-400 text-center italic">
          Ingen bilder 📷
        </Text>
      )}

      {/* Location info */}
      {post?.location ? (
        <View className="bg-sky-50 rounded-xl p-3 mt-4">
          {/* Show coordinates if they exist */}
          {post.location.latitude && post.location.longitude ? (
            <Text className="text-gray-600">
              Latitude: {post.location.latitude.toFixed(5)} | Longitude:{" "}
              {post.location.longitude.toFixed(5)}
            </Text>
          ) : (
            <Text className="text-gray-500">Ingen koordinater</Text>
          )}

          {/* Show address if available */}
          {post.address ? (
            <Text className="text-gray-600 italic mt-1">
              Adresse: {post.address}
            </Text>
          ) : (
            <Text className="text-gray-400 italic mt-1">Ukjent adresse</Text>
          )}
        </View>
      ) : null}
    </ScrollView>

    </View>
  );
}
