import React, { useState } from "react";
import { ScrollView, View, Alert } from "react-native";
import { TextInput, Button, Title, Switch, Text } from "react-native-paper";
import { API_URL } from "../api";

export default function Formulario({ route, navigation }) {
  // Se veio um filme pelos parâmetros = edição; senão = cadastro
  const filme = route.params?.filme;

  const [titulo, setTitulo] = useState(filme?.titulo ?? "");
  const [ano, setAno] = useState(filme ? String(filme.ano ?? "") : "");
  const [genero, setGenero] = useState(filme?.genero ?? "");
  const [nota, setNota] = useState(filme ? String(filme.nota ?? "") : "");
  const [assistido, setAssistido] = useState(filme?.assistido ?? false);

  async function salvar() {
    if (!titulo.trim()) {
      Alert.alert("Atenção", "O título é obrigatório.");
      return;
    }
    const corpo = JSON.stringify({
      titulo,
      ano: ano ? Number(ano) : undefined,
      genero,
      nota: nota ? Number(nota) : undefined,
      assistido,
    });
    const opcoes = {
      headers: { "Content-Type": "application/json" },
      body: corpo,
    };
    try {
      const resposta = filme
        ? await fetch(API_URL + "/filmes/" + filme._id, { ...opcoes, method: "PUT" })  // UPDATE
        : await fetch(API_URL + "/filmes", { ...opcoes, method: "POST" });              // CREATE
      if (!resposta.ok) {
        const erro = await resposta.json().catch(() => ({}));
        throw new Error(erro.erro || "HTTP " + resposta.status);
      }
      navigation.goBack();   // volta pra biblioteca (que recarrega sozinha)
    } catch (erro) {
      Alert.alert("Erro ao salvar", erro.message);
    }   // volta pra biblioteca (que recarrega sozinha)
  }

  return (
    <ScrollView style={{ flex: 1, padding: 16 }}>
      <Title>{filme ? "Editar filme" : "Novo filme"}</Title>

      <TextInput label="Título *" value={titulo} onChangeText={setTitulo} mode="outlined" style={{ marginTop: 8 }} />
      <TextInput label="Ano" value={ano} onChangeText={setAno} keyboardType="numeric" mode="outlined" style={{ marginTop: 8 }} />
      <TextInput label="Gênero" value={genero} onChangeText={setGenero} mode="outlined" style={{ marginTop: 8 }} />
      <TextInput label="Nota (0 a 10)" value={nota} onChangeText={setNota} keyboardType="numeric" mode="outlined" style={{ marginTop: 8 }} />

      <View style={{ flexDirection: "row", alignItems: "center", marginTop: 12 }}>
        <Switch value={assistido} onValueChange={setAssistido} />
        <Text style={{ marginLeft: 8 }}>Já assisti esse filme</Text>
      </View>

      <Button mode="contained" onPress={salvar} style={{ marginTop: 24 }}>
        Salvar
      </Button>
    </ScrollView>
  );
}
