import { Link } from "expo-router";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const ProjetoCard = ({ title, description, link }) => (
  <View style={styles.card}>
    <Text style={styles.cardTitle}>{title}</Text>
    <Text style={styles.cardDescription}>{description}</Text>
    <Link href={`${link}`} style={styles.cardLink}>
      {link}
    </Link>
  </View>
);

export default function ProjetosScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Projetos em Destaque</Text>
        <Text style={styles.description}>
          Durante meu aprendizado desenvolvi projetos para consolidar e
          desenvolver novas habilidades. Aqui estão alguns deles:
        </Text>

        <ProjetoCard
          title="Intellitrip"
          description="Gerenciador de viagens completo, onde é possível enviar convites, adicionar atividades e receber sugestões."
          link="https://github.com/JoaoPeNascimento/IntelliTrip"
        />
        <ProjetoCard
          title="HealSync"
          description="Sistema de gerenciamento de instituições de saúde."
          link="https://github.com/JoaoPeNascimento/healsync-f"
        />
        <ProjetoCard
          title="Taskflow"
          description="Lista de tarefas To-Do. Permite criar novas atividades, marcar como concluídas ou excluir."
          link="https://github.com/JoaoPeNascimento/Taskflow"
        />
        <ProjetoCard
          title="FSW barber"
          description="FSW Barber é uma plataforma web de agendamento online que conecta clientes a barbearias, permitindo reservar serviços de forma rápida e intuitiva."
          link="https://github.com/JoaoPeNascimento/FSW-Barber"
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
    marginBottom: 16,
    borderBottomWidth: 2,
    borderBottomColor: "#4F46E5",
    paddingBottom: 8,
  },
  description: {
    fontSize: 16,
    color: "#D1D5DB",
    marginBottom: 24,
    lineHeight: 22,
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
    color: "#93C5FD",
    marginBottom: 8,
  },
  cardDescription: {
    fontSize: 16,
    color: "#D1D5DB",
    lineHeight: 22,
  },
  cardLink: {
    fontSize: 16,
    fontWeight: 300,
    color: "#93C5FD",
  },
});
