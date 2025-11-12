import { Tabs } from "expo-router";
import {
  BookOpen,
  Brain,
  FolderKanban,
  Home,
  Mail,
  User,
} from "lucide-react-native";
import React from "react";

// Você pode ajustar as cores aqui
const corAtiva = "#6366F1"; // Um tom de roxo/azul
const corInativa = "#9CA3AF"; // Um tom de cinza

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: corAtiva,
        tabBarInactiveTintColor: corInativa,
        headerShown: false, // Esconde o header padrão em todas as telas
        tabBarStyle: {
          backgroundColor: "#111827", // Fundo escuro para a barra
          borderTopColor: "#374151", // Linha sutil no topo
        },
      }}
    >
      <Tabs.Screen
        name="index" // Esta é a tela Home
        options={{
          title: "Início",
          tabBarIcon: ({ color }) => <Home color={color} size={24} />,
        }}
      />
      <Tabs.Screen
        name="sobre"
        options={{
          title: "Sobre",
          tabBarIcon: ({ color }) => <User color={color} size={24} />,
        }}
      />
      <Tabs.Screen
        name="formacao"
        options={{
          title: "Formação",
          tabBarIcon: ({ color }) => <BookOpen color={color} size={24} />,
        }}
      />
      <Tabs.Screen
        name="habilidades"
        options={{
          title: "Habilidades",
          tabBarIcon: ({ color }) => <Brain color={color} size={24} />,
        }}
      />
      <Tabs.Screen
        name="projetos"
        options={{
          title: "Projetos",
          tabBarIcon: ({ color }) => <FolderKanban color={color} size={24} />,
        }}
      />
      <Tabs.Screen
        name="contato"
        options={{
          title: "Contato",
          tabBarIcon: ({ color }) => <Mail color={color} size={24} />,
        }}
      />
    </Tabs>
  );
}
