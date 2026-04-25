import { View, Text, Image, ScrollView, TouchableOpacity, TextInput } from "react-native";
import React, { useEffect, useState } from "react";
import axios from "@/api/axios";
import { useLocalSearchParams, useRouter } from "expo-router";
import * as ImagePicker from "expo-image-picker";

export default function BlogDetail() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const [blog, setBlog] = useState<any>(null);
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState<any>(null);

  const fetchBlog = async () => {
    try {
      const { data } = await axios.get(`/blogs/${id}`);
      setBlog(data);
      setTitle(data.title);
      setDescription(data.description);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchBlog();
  }, [id]);

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      quality: 1,
    });
    if (!result.canceled) {
      setImage(result.assets[0]);
    }
  };

  const handleUpdate = async () => {
    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("description", description);
      formData.append("_method", "PUT");

      if (image) {
        const response = await fetch(image.uri);
        const blob = await response.blob();
        const file = new File([blob], "blog.jpg", { type: blob.type });
        formData.append("image", file);
      }

      await axios.post(`/blogs/${id}`, formData);

      setEditing(false);
      fetchBlog();
    } catch (error: any) {
      alert(error.response?.data?.message ?? "Failed to update blog.");
    }
  };

  const handleDelete = async () => {
    // ✅ use confirm() instead of Alert for web
    const confirmed = confirm("Are you sure you want to delete this blog?");
    if (!confirmed) return;

    try {
      await axios.delete(`/blogs/${id}`);
      router.push("/(tabs)/home" as any);
    } catch (error: any) {
      alert(error.response?.data?.message ?? "Failed to delete blog.");
    }
  };

  if (!blog) {
    return (
      <View className="flex-1 items-center justify-center">
        <Text>Loading...</Text>
      </View>
    );
  }

  return (
    <ScrollView className="flex-1 p-4">

      {/* Back Button */}
      <TouchableOpacity
        onPress={() => router.push("/(tabs)/home" as any)}
        className="mb-4"
      >
        <Text className="text-blue-500 font-bold">← Back</Text>
      </TouchableOpacity>

      {editing ? (
        <View className="gap-4">
          <TextInput
            value={title}
            onChangeText={setTitle}
            className="h-12 px-4 border"
            placeholder="Title"
          />
          <TextInput
            value={description}
            onChangeText={setDescription}
            className="px-4 py-2 border"
            placeholder="Description"
            multiline
            numberOfLines={4}
          />
          <TouchableOpacity
            onPress={pickImage}
            className="h-12 px-4 border items-center justify-center"
          >
            <Text>Change Image</Text>
          </TouchableOpacity>
          {image && (
            <Image
              source={{ uri: image.uri }}
              style={{ width: "100%", height: 200 }}
            />
          )}

          <TouchableOpacity
            onPress={handleUpdate}
            className="h-12 rounded-full bg-blue-500 items-center justify-center"
          >
            <Text className="text-white font-bold">Save Changes</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => setEditing(false)}
            className="h-12 rounded-full bg-gray-300 items-center justify-center"
          >
            <Text className="font-bold">Cancel</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View className="gap-4">
          <Text className="text-xl font-bold">{blog.title}</Text>
          <Image
            source={{ uri: `http://127.0.0.1:8000/storage/${blog.image}` }}
            style={{ width: "100%", height: 200 }}
          />
          <Text>{blog.description}</Text>

          <TouchableOpacity
            onPress={() => setEditing(true)}
            className="h-12 rounded-full bg-blue-500 items-center justify-center"
          >
            <Text className="text-white font-bold">Edit</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={handleDelete}
            className="h-12 rounded-full bg-red-500 items-center justify-center"
          >
            <Text className="text-white font-bold">Delete</Text>
          </TouchableOpacity>
        </View>
      )}

    </ScrollView>
  );
}