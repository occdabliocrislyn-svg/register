import {
  View,
  Text,
  Alert,
  TextInput,
  TouchableOpacity,
  Image,
  ScrollView,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { useState } from "react";
import axios from "@/api/axios";
import { useRouter } from "expo-router";

export default function Create() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [image, setImage] = useState<any>(null);
  const [description, setDescription] = useState("");
  const [errors, setErrors] = useState<any>({});

  const validate = () => {
    const newErrors: any = {};
    if (!title) newErrors.title = "Title is required.";
    if (!description) newErrors.description = "Description is required.";
    if (!image) newErrors.image = "Image is required.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const pickImage = async () => {
    const permissionResult =
      await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permissionResult.granted) {
      Alert.alert(
        "Permission required",
        "Permission to access the media library is required."
      );
      return;
    }

    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0]);
    }
  };

  const handleCreateBlog = async () => {
    if (!validate()) return;

    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("description", description);

      const response = await fetch(image.uri);
      const blob = await response.blob();
      const file = new File([blob], "blog.jpg", { type: blob.type });
      formData.append("image", file);

      await axios.post("/create/blog", formData);

      setTitle("");
      setDescription("");
      setImage(null);
      setErrors({});

      router.push("/(tabs)/home" as any);
    } catch (error: any) {
      alert(error.response?.data?.message ?? "Failed to create blog.");
    }
  };

  return (
    <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
      <View className="flex-1 bg-gray-100 px-5 py-6">

        {/* Card */}
        <View className="bg-white rounded-3xl p-5 shadow-xl gap-5">

          {/* Header */}
          <View className="items-center">
            <Text className="text-2xl font-extrabold text-green-600">
              Create Blog
            </Text>
            <Text className="text-gray-400 text-sm">
              Share your story ✍️
            </Text>
          </View>

          {/* Image Preview */}
          <TouchableOpacity
            onPress={pickImage}
            className="h-44 bg-gray-200 rounded-2xl items-center justify-center overflow-hidden"
          >
            {image ? (
              <Image
                source={{ uri: image.uri }}
                className="w-full h-full"
              />
            ) : (
              <Text className="text-gray-500">Tap to upload image</Text>
            )}
          </TouchableOpacity>
          {errors.image && (
            <Text className="text-red-500 text-xs">{errors.image}</Text>
          )}

          {/* Title */}
          <View>
            <Text className="text-gray-600 mb-1 ml-1">Title</Text>
            <TextInput
              value={title}
              onChangeText={setTitle}
              className="h-12 px-4 rounded-xl border border-gray-200 bg-gray-50"
              placeholder="Enter blog title"
            />
            {errors.title && (
              <Text className="text-red-500 text-xs mt-1">
                {errors.title}
              </Text>
            )}
          </View>

          {/* Description */}
          <View>
            <Text className="text-gray-600 mb-1 ml-1">Description</Text>
            <TextInput
              value={description}
              onChangeText={setDescription}
              multiline
              className="h-28 px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-start"
              placeholder="Write something..."
            />
            {errors.description && (
              <Text className="text-red-500 text-xs mt-1">
                {errors.description}
              </Text>
            )}
          </View>

          {/* Create Button */}
          <TouchableOpacity
            onPress={handleCreateBlog}
            className="h-12 rounded-xl bg-green-600 items-center justify-center shadow-md"
          >
            <Text className="text-white font-bold text-lg">
              Publish
            </Text>
          </TouchableOpacity>

          {/* Back Button */}
          <TouchableOpacity
            onPress={router.back}
            className="h-12 rounded-xl bg-red-500 items-center justify-center"
          >
            <Text className="text-white font-bold">
              Back
            </Text>
          </TouchableOpacity>

        </View>
      </View>
    </ScrollView>
  );
}