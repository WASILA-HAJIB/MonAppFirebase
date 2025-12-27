import React, { useEffect, useState } from "react";
import { View, Text, Button, FlatList, StyleSheet } from "react-native";
import { collection, addDoc, getDocs } from "firebase/firestore";
import { db } from "../firebaseConfig";
import { useRouter } from "expo-router";

export default function TasksScreen() {
  const router = useRouter();
  const [taches, setTaches] = useState([]);

  const lireTaches = async () => {
    const querySnapshot = await getDocs(collection(db, "taches"));
    const data = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    setTaches(data);
  };

  const ajouterTache = async () => {
    await addDoc(collection(db, "taches"), { titre: "Nouvelle tâche", fait: false });
    lireTaches();
  };

  useEffect(() => {
    lireTaches();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Liste des tâches</Text>
      <Button title="Ajouter une tâche" onPress={ajouterTache} />
      <FlatList
        data={taches}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Text style={styles.item}>• {item.titre} - {item.fait ? "✅" : "❌"}</Text>
        )}
      />
      <Button title="Déconnexion" onPress={() => router.push("/login")} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 10 },
  item: { fontSize: 18, marginVertical: 5 }
});
