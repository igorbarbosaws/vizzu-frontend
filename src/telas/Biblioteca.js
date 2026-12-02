import React, { useEffect, useState } from "react";
import { View, FlatList, Alert } from "react-native";
import {
  Card, Title, Paragraph, Button, FAB, ActivityIndicator, Text,
} from "react-native-paper";
import { API_URL } from "../api";

export default function Biblioteca({ navigation }) {
  const [filmes, setFilmes] = useState([]);
  const [carregando, setCarregando] = useState(true);

  // READ — busca a lista no backend
  async function carregar() {
    setCarregando(true);
    try {
      const resposta = await fetch(API_URL + "/filmes");
      if (!resposta.ok) throw new Error("HTTP " + resposta.status);
      setFilmes(await resposta.json());
    } catch (erro) {
      Alert.alert("Erro", "Não foi possível falar com a API (" + API_URL + "). Verifique se o backend está rodando e o IP em src/api.js.");
    } finally {
      setCarregando(false);
    }
  }

  // Recarrega toda vez que a tela abre
  useEffect(() => {
    const aoVoltar = navigation.addListener("focus", carregar);
    return aoVoltar;
  }, [navigation]);

  // DELETE — exclui e recarrega a lista
  async function excluir(id) {
    await fetch(API_URL + "/filmes/" + id, { method: "DELETE" });
    carregar();
  }

  function confirmarExclusao(filme) {
    Alert.alert("Excluir filme", `Excluir "${filme.titulo}"?`, [
      { text: "Cancelar", style: "cancel" },
      { text: "Excluir", style: "destructive", onPress: () => excluir(filme._id) },
    ]);
  }

  if (carregando) {
    return <ActivityIndicator animating={true} style={{ marginTop: 50 }} />;
  }

  return (
    <View style={{ flex: 1 }}>
      <FlatList
        data={filmes}
        keyExtractor={(filme) => filme._id}   // MongoDB usa _id
        renderItem={({ item }) => (
          <Card style={{ margin: 10 }}>
            <Card.Content>
              <Title>{item.titulo}</Title>
              <Paragraph>
                {item.genero || "—"} • {item.ano || "—"} • nota {item.nota ?? "—"}
              </Paragraph>
              <Paragraph>{item.assistido ? "✅ Assistido" : "🎬 Não assistido"}</Paragraph>
            </Card.Content>
            <Card.Actions>
              {/* UPDATE: navega pro formulário carregando o filme */}
              <Button onPress={() => navigation.navigate("Formulario", { filme: item })}>
                Editar
              </Button>
              <Button textColor="red" onPress={() => confirmarExclusao(item)}>
                Excluir
              </Button>
            </Card.Actions>
          </Card>
        )}
        ListEmptyComponent={
          <Text style={{ textAlign: "center", marginTop: 60 }}>
            Nenhum filme cadastrado.{"\n"}Toque em + para começar!
          </Text>
        }
      />
      {/* CREATE: FAB abre o formulário vazio */}
      <FAB
        icon="plus"
        style={{ position: "absolute", right: 16, bottom: 16 }}
        onPress={() => navigation.navigate("Formulario", {})}
      />
    </View>
  );
}
