import React, { useEffect, useState } from "react";
import { View, TextInput, Button, FlatList } from "react-native";
import { socket } from "../services/socket";

export default function ChatScreen({ route }) {
  const { user, contact } = route.params;
  const [text, setText] = useState("");
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    socket.on("message:receive", (msg) => {
      setMessages(prev => [...prev, msg]);
    });

    return () => socket.off("message:receive");
  }, []);

  const send = () => {
    socket.emit("message:send", {
      to: contact._id,
      payload: { text }
    });
    setMessages(prev => [...prev, { text, from: user._id }]);
    setText("");
  };

  return (
    <View>
      <FlatList
        data={messages}
        renderItem={({ item }) => <Text>{item.text}</Text>}
      />
      <TextInput value={text} onChangeText={setText} />
      <Button title="Send" onPress={send} />
    </View>
  );
}
