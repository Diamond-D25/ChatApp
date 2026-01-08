import React from "react";
import { View, Text } from "react-native";

export default function MessageBubble({ text, isOwn }) {
  return (
    <View style={{ alignSelf: isOwn ? "flex-end" : "flex-start" }}>
      <Text>{text}</Text>
    </View>
  );
}
