// components/CurrentLocation.tsx
import React, { useEffect, useState } from "react";
import { View, Text, Pressable, ActivityIndicator } from "react-native";
import * as Location from "expo-location";

type CurrentLocationProps = {
  handleLocation: (coords: { latitude: number; longitude: number }) => void;
};
export default function CurrentLocation({ handleLocation }: CurrentLocationProps) {
  const [location, setLocation] = useState<any>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const getLocation = async () => {
    setLoading(true);
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        setErrorMsg("Tillatelse til å bruke posisjon ble nektet");
        setLoading(false);
        return;
      }

      const currentLocation = await Location.getCurrentPositionAsync({});
      setLocation(currentLocation.coords);
      
      handleLocation(currentLocation.coords);

    } catch (error) {
      console.error("Location error:", error);
      setErrorMsg("Kunne ikke hente posisjon");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View className="mt-4 mb-6 p-3 border border-gray-300 rounded-lg bg-gray-50">
      <Text className="text-gray-700 font-semibold mb-2">📍 Lokasjon</Text>

      {errorMsg && <Text className="text-red-500 mb-2">{errorMsg}</Text>}

      {location ? (
        <Text className="text-gray-600 mb-2">
          Latitude: {location.latitude} | Lonitude: {location.longitude}
        </Text>
      ) : (
        <Text className="text-gray-500 mb-2">Ingen posisjon valgt</Text>
      )}

      <Pressable
        onPress={getLocation}
        className="bg-blue-500 py-2 px-4 rounded-md"
      >
        {loading ? (
          <ActivityIndicator color="white" />
        ) : (
          <Text className="text-white font-semibold text-center">Hent posisjon</Text>
        )}
      </Pressable>
    </View>
  );
}

