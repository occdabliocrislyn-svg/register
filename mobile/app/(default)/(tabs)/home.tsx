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
    <View className="flex-1 p-4">

      <TouchableOpacity
        onPress={() => router.push("/(pages)/home/create" as any)}
        className="h-12 rounded-full bg-blue-500 items-center justify-center mb-4"
      >
        <Text className="text-white font-bold">Create Blog</Text>
      </TouchableOpacity>

      <FlatList
        data={blogs}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => router.push(`/(pages)/home/${item.id}` as any)}
            className="border p-4 mb-4 gap-2"
          >
            <Text className="font-bold text-lg">{item.title}</Text>
            <Image
              source={{ uri: `http://127.0.0.1:8000/storage/${item.image}` }}
              style={{ width: "100%", height: 200 }}
            />
            <Text>{item.description}</Text>
          </TouchableOpacity>
        )}
      />

    </View>
  );
}