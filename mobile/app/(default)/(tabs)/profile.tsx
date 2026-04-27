import { View, Text, TouchableOpacity, Image } from "react-native";
import React from "react";
import { useAuth } from "@/contexts/auth-context";

export default function Profile() {
  const { logout, user } = useAuth();

  return (
    <View className="flex-1 bg-gray-100 px-6 py-8">

      {/* Header */}
      <View className="items-center mb-6">
        <View className="w-28 h-28 rounded-full overflow-hidden border-4 border-blue-200 bg-gray-200 items-center justify-center">
          {user?.image ? (
            <Image
              source={{ uri: `http://127.0.0.1:8000/storage/${user.image}` }}
              className="w-full h-full"
            />
          ) : (
            <Text className="text-gray-400 text-xs">No Image</Text>
          )}
        </View>

        <Text className="text-xl font-extrabold text-gray-800 mt-4">
          {user?.name}
        </Text>
        <Text className="text-gray-400 text-sm">
          {user?.email}
        </Text>
      </View>

      {/* Info Card */}
      <View className="bg-white rounded-2xl p-5 shadow-md gap-4">

        <View>
          <Text className="text-gray-400 text-xs">Full Name</Text>
          <Text className="text-gray-800 font-semibold text-base">
            {user?.name}
          </Text>
        </View>

        <View>
          <Text className="text-gray-400 text-xs">Email Address</Text>
          <Text className="text-gray-800 font-semibold text-base">
            {user?.email}
          </Text>
        </View>

      </View>

      {/* Logout Button */}
      <TouchableOpacity
        onPress={logout}
        className="mt-8 h-12 rounded-xl bg-red-500 items-center justify-center shadow-md"
      >
        <Text className="text-white font-bold text-lg">
          Logout
        </Text>
      </TouchableOpacity>

    </View>
  );
}