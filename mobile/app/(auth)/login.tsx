import { useAuth } from "@/contexts/auth-context";
import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";

export default function Login() {
  const { login } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  const validate = () => {
    const newErrors: { email?: string; password?: string } = {};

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

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = () => {
    if (!validate()) return;
    login({ email, password });
  };

  return (
    <View className="flex-1 justify-center px-6 bg-blue-50">
      {/* Card */}
      <View className="bg-white p-6 rounded-3xl shadow-xl gap-5">

        {/* Title */}
        <View className="items-center mb-2">
          <Text className="text-3xl font-extrabold text-blue-600">
            Welcome Back
          </Text>
          <Text className="text-gray-400 text-sm mt-1">
            Login to continue
          </Text>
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
            placeholder="••••••••"
            secureTextEntry
          />
          {errors.password && (
            <Text className="text-red-500 text-xs mt-1">{errors.password}</Text>
          )}
        </View>

        {/* Button */}
        <TouchableOpacity
          onPress={handleLogin}
          className="h-12 rounded-xl bg-blue-600 items-center justify-center shadow-md"
        >
          <Text className="text-white font-bold text-lg">
            LOGIN
          </Text>
        </TouchableOpacity>

        {/* Divider */}
        <View className="flex-row items-center">
          <View className="flex-1 h-[1px] bg-gray-200" />
          <Text className="mx-2 text-gray-400 text-xs">OR</Text>
          <View className="flex-1 h-[1px] bg-gray-200" />
        </View>

        {/* Register */}
        <View className="flex-row justify-center">
          <Text className="text-gray-500">No account yet? </Text>
          <TouchableOpacity onPress={() => router.push("/register")}>
            <Text className="text-blue-600 font-bold">Sign up here</Text>
          </TouchableOpacity>
        </View>

      </View>
    </View>
  );
}