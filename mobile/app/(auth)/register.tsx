import { useAuth } from "@/contexts/auth-context";
import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  ScrollView,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";

export default function Register() {
  const { register } = useAuth();
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [password_confirmation, setPasswordConfirmation] = useState("");
  const [image, setImage] = useState<string | null>(null);
  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    password?: string;
    password_confirmation?: string;
    image?: string;
  }>({});

  const validate = () => {
    const newErrors: any = {};

    if (!name) newErrors.name = "Name is required.";

    if (!email) {
      newErrors.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Enter a valid email address.";
    }

    if (!password) {
      newErrors.password = "Password is required.";
    } else if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters.";
    }

    if (!password_confirmation) {
      newErrors.password_confirmation = "Please confirm your password.";
    } else if (password !== password_confirmation) {
      newErrors.password_confirmation = "Passwords do not match.";
    }

    if (!image) newErrors.image = "Image is required.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== "granted") {
      alert("Permission to access gallery is required!");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 0.8,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const handleRegister = async () => {
    if (!validate()) return;
    await register({ name, email, password, password_confirmation, image });
    alert("Registration successful! Please log in.");
    router.push("/login");
  };

  return (
    <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
      <View className="flex-1 justify-center px-6 bg-blue-50">

        <View className="bg-white rounded-3xl p-6 shadow-xl gap-5">

          {/* Title */}
          <View className="items-center">
            <Text className="text-3xl font-extrabold text-blue-600">
              Create Account
            </Text>
            <Text className="text-gray-400 text-sm mt-1">
              Join us today
            </Text>
          </View>

          {/* Avatar Picker */}
          <View className="items-center">
            <TouchableOpacity
              onPress={pickImage}
              className="w-24 h-24 rounded-full bg-gray-100 items-center justify-center overflow-hidden border-2 border-blue-200"
            >
              {image ? (
                <Image
                  source={{ uri: image }}
                  className="w-full h-full"
                />
              ) : (
                <Text className="text-gray-400 text-xs text-center">
                  Upload Photo
                </Text>
              )}
            </TouchableOpacity>

            {errors.image && (
              <Text className="text-red-500 text-xs mt-2">
                {errors.image}
              </Text>
            )}
          </View>

          {/* Name */}
          <View>
            <Text className="text-gray-600 mb-1 ml-1">Full Name</Text>
            <TextInput
              value={name}
              onChangeText={setName}
              className="h-12 px-4 rounded-xl border border-gray-200 bg-gray-50"
              placeholder="Enter your name"
            />
            {errors.name && (
              <Text className="text-red-500 text-xs mt-1">{errors.name}</Text>
            )}
          </View>

          {/* Email */}
          <View>
            <Text className="text-gray-600 mb-1 ml-1">Email</Text>
            <TextInput
              value={email}
              onChangeText={setEmail}
              className="h-12 px-4 rounded-xl border border-gray-200 bg-gray-50"
              placeholder="example@email.com"
              autoCapitalize="none"
            />
            {errors.email && (
              <Text className="text-red-500 text-xs mt-1">{errors.email}</Text>
            )}
          </View>

          {/* Password */}
          <View>
            <Text className="text-gray-600 mb-1 ml-1">Password</Text>
            <TextInput
              value={password}
              onChangeText={setPassword}
              className="h-12 px-4 rounded-xl border border-gray-200 bg-gray-50"
              placeholder="Enter password"
              secureTextEntry
            />
            {errors.password && (
              <Text className="text-red-500 text-xs mt-1">
                {errors.password}
              </Text>
            )}
          </View>

          {/* Confirm Password */}
          <View>
            <Text className="text-gray-600 mb-1 ml-1">Confirm Password</Text>
            <TextInput
              value={password_confirmation}
              onChangeText={setPasswordConfirmation}
              className="h-12 px-4 rounded-xl border border-gray-200 bg-gray-50"
              placeholder="Repeat password"
              secureTextEntry
            />
            {errors.password_confirmation && (
              <Text className="text-red-500 text-xs mt-1">
                {errors.password_confirmation}
              </Text>
            )}
          </View>

          {/* Button */}
          <TouchableOpacity
            onPress={handleRegister}
            className="h-12 rounded-xl bg-blue-600 items-center justify-center shadow-md"
          >
            <Text className="text-white font-bold text-lg">
              SIGN UP
            </Text>
          </TouchableOpacity>

          {/* Login */}
          <View className="flex-row justify-center">
            <Text className="text-gray-500">Already have an account? </Text>
            <TouchableOpacity onPress={() => router.push("/login")}>
              <Text className="text-blue-600 font-bold">Login</Text>
            </TouchableOpacity>
          </View>

        </View>
      </View>
    </ScrollView>
  );
}