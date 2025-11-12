import { AppWindow, Code, Computer, Database } from "lucide-react-native";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const CardCapacidade = ({ icon, title, description }) => (
  <View style={styles.card}>
    <View style={{ marginRight: 16, marginTop: 4 }}>{icon}</View>
    <View style={{ flex: 1 }}>
      <Text style={styles.cardTitle}>{title}</Text>
      <Text style={styles.cardDescription}>{description}</Text>
    </View>
  </View>
);

export default function CapacidadesScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Habilidades</Text>

        <CardCapacidade
          icon={<AppWindow color="#93C5FD" size={32} />}
          title="Desenvolvimento Front End"
          description="Utilizando frameworks modernos como Next.js, Vue.js e Angular, sou capaz de desenvolver aplicações modernas."
        />
        <CardCapacidade
          icon={<Code color="#93C5FD" size={32} />}
          title="Desenvolvimento Back End"
          description="Sou capaz de desenvolver API's completas utilizando tecnologias como Python, Java (Spring boot) e Node.js."
        />
        <CardCapacidade
          icon={<Computer color="#93C5FD" size={32} />}
          title="Infraestrutura"
          description="Possuo conhecimentos básicos em tecnologias relacionadas a infraestrutura de sistemas, como Docker, Kubernets e DevOps."
        />
        <CardCapacidade
          icon={<Database color="#93C5FD" size={32} />}
          title="Banco de dados"
          description="Conhecimentos práticos na utilização de bancos de dados como Oracle, Postgres e MongoDB."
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
    flexDirection: "row",
    alignItems: "flex-start",
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: "#FFF",
    marginBottom: 8,
  },
  cardDescription: {
    fontSize: 16,
    color: "#D1D5DB",
    lineHeight: 22,
  },
});
