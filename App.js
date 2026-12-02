import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { PaperProvider } from "react-native-paper";
import Biblioteca from "./src/telas/Biblioteca";
import Formulario from "./src/telas/Formulario";

const Pilha = createNativeStackNavigator();

export default function App() {
  return (
    <PaperProvider>
      <NavigationContainer>
        <Pilha.Navigator initialRouteName="Biblioteca">
          <Pilha.Screen
            name="Biblioteca"
            component={Biblioteca}
            options={{ title: "Minha Biblioteca de Filmes" }}
          />
          <Pilha.Screen
            name="Formulario"
            component={Formulario}
            options={{ title: "Filme" }}
          />
        </Pilha.Navigator>
      </NavigationContainer>
    </PaperProvider>
  );
}
