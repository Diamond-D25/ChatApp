import React, { useState } from "react";
import { View, TextInput, Button, Text, Alert } from "react-native";
import { register } from "../services/auth.service";

export default function RegisterScreen({ navigation }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const onRegister = async () => {
    if (!username || !password) {
      Alert.alert("Erreur", "Tous les champs sont obligatoires");
      return;
    }

    try {
      setLoading(true);
      await register(username, password);
      Alert.alert("Succès", "Compte créé avec succès");
      navigation.replace("Login");
    } catch (err) {
      Alert.alert(
        "Erreur",
        err.response?.data?.message || "Erreur lors de l'inscription"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 22, marginBottom: 20 }}>Créer un compte</Text>

      <TextInput
        placeholder="Nom d'utilisateur"
        value={username}
        onChangeText={setUsername}
        autoCapitalize="none"
        style={{ borderWidth: 1, marginBottom: 10, padding: 10 }}
      />

      <TextInput
        placeholder="Mot de passe"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={{ borderWidth: 1, marginBottom: 20, padding: 10 }}
      />

      <Button
        title={loading ? "Création..." : "S'inscrire"}
        onPress={onRegister}
        disabled={loading}
      />

      <Text
        style={{ marginTop: 20, color: "blue" }}
        onPress={() => navigation.replace("Login")}
      >
        Déjà un compte ? Se connecter
      </Text>
    </View>
  );
}
