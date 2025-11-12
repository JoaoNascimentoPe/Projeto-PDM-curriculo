import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Card = ({ title, subtitle, items }) => (
  <View style={styles.card}>
    <Text style={styles.cardTitle}>{title}</Text>
    <Text style={styles.cardSubtitle}>{subtitle}</Text>
    {items.map((item, index) => (
      <Text key={index} style={styles.cardItem}>
        • {item}
      </Text>
    ))}
  </View>
);

export default function FormacaoScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Formação acadêmica</Text>

        <Card
          title="Análise e desenvolvimento de sistemas - ETE Porto Digital"
          subtitle="Curso técnico (2019 - 2021)"
          items={[
            "Lógica de programação.",
            "Banco de dados.",
            "Redes de computadores.",
            "UI/UX",
            "Empreendedorismo",
          ]}
        />

        <Card
          title="Sistemas para internet - UNICAP"
          subtitle="Superior tecnólogo (2024.1 - 2026.1)"
          items={[
            "Lógica de programação.",
            "Banco de dados.",
            "Redes de computadores.",
            "UI/UX",
            "Programação FrontEnd",
            "Aplicações Orientadas a serviços",
            "Programação Mobile",
            "Programação Orientada a objetos",
            "Programação Imperativa",
            "Inteligência Artificial",
          ]}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#1F2937" },
  container: { padding: 24 },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#FFF",
    marginBottom: 24,
    borderBottomWidth: 2,
    borderBottomColor: "#4F46E5",
    paddingBottom: 8,
  },
  card: {
    backgroundColor: "#374151",
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: "#FFF",
    marginBottom: 4,
  },
  cardSubtitle: {
    fontSize: 16,
    color: "#93C5FD",
    marginBottom: 16,
    fontStyle: "italic",
  },
  cardItem: {
    fontSize: 16,
    color: "#D1D5DB",
    marginBottom: 8,
    lineHeight: 22,
  },
});
