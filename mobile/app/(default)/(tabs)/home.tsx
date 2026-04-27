import { View, Text, FlatList, TouchableOpacity, Image } from "react-native";
import React, { useEffect, useState } from "react";
import axios from "@/api/axios";
import { useRouter } from "expo-router";

export default function Home() {
  const router = useRouter();
  const [blogs, setBlogs] = useState<any[]>([]);

  const fetchBlogs = async () => {
    try {
      const { data } = await axios.get("/blogs");
      setBlogs(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  return (
    <View className="flex-1 bg-gray-100">

      {/* Blog List */}
      <FlatList
        contentContainerStyle={{ padding: 16, paddingBottom: 100 }}
        data={blogs}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => router.push(`/(pages)/home/${item.id}` as any)}
            className="bg-white rounded-2xl mb-4 overflow-hidden shadow-md"
          >
            {/* Image */}
            <Image
              source={{ uri: `http://127.0.0.1:8000/storage/${item.image}` }}
              className="w-full h-48"
            />

            {/* Content */}
            <View className="p-4 gap-2">
              <Text className="text-lg font-extrabold text-gray-800">
                {item.title}
              </Text>

              <Text
                numberOfLines={2}
                className="text-gray-500 text-sm"
              >
                {item.description}
              </Text>

              <Text className="text-blue-500 text-xs mt-1">
                Read more →
              </Text>
            </View>
          </TouchableOpacity>
        )}
      />

      {/* Floating Create Button */}
      <TouchableOpacity
        onPress={() => router.push("/(pages)/home/create" as any)}
        className="absolute bottom-6 right-6 bg-blue-600 w-14 h-14 rounded-full items-center justify-center shadow-lg"
      >
        <Text className="text-white text-2xl font-bold">+</Text>
      </TouchableOpacity>

    </View>
  );
}