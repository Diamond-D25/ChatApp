import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import api from "../services/api";
import { connectSocket } from "../services/socket";

export default function UsersScreen({ route, navigation }) {
  const { user } = route.params;
  const [users, setUsers] = useState([]);

  useEffect(() => {
    if (user?._id) {
      connectSocket(user._id);
    }
    api.get("/users").then(res => setUsers(res.data));
  }, []);

  return (
    <View>
      {users.map(u => (
        <TouchableOpacity
          key={u._id}
          onPress={() => navigation.navigate("Chat", { user, contact: u })}
        >
          <Text>{u.username}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}
