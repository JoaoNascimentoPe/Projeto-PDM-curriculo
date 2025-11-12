import { Smartphone } from "lucide-react-native";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function SobreScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Sobre</Text>
        <Text style={styles.description}>
          Desenvolvedor web em formação com foco em tecnologias modernas como
          Next.js, Node.js, Typescript e Spring Boot. Experiência prática com
          Oracle PL/SQL durante residência tecnológica, construção de APIs REST,
          integração com bancos de dados e boas práticas de desenvolvimento.
          Busco oportunidades para criar soluções escaláveis e eficientes.
        </Text>

        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Smartphone color="#93C5FD" size={24} />
            <Text style={styles.cardTitle}>Sobre este Aplicativo</Text>
          </View>
          <Text style={styles.cardText}>
            Este app é um portfólio móvel construído com React Native e Expo.
          </Text>
          <Text style={styles.cardSubTitle}>Tecnologias Usadas:</Text>
          <Text style={styles.cardText}>• React Native</Text>
          <Text style={styles.cardText}>• Expo (Expo Router)</Text>
          <Text style={styles.cardText}>• Lucide Icons</Text>

          <Text style={styles.cardSubTitle}>Funcionalidade Extra:</Text>
          <Text style={styles.cardText}>
            A aba "Contato" é possível enviar uma mensagem direta (via whatsapp)
            para mim, ou para qualquer outro contato que desejar, basta alterar
            o número.
          </Text>
        </View>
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
    fontSize: 18,
    color: "#D1D5DB",
    marginBottom: 24,
    lineHeight: 24,
  },
  card: {
    backgroundColor: "#374151", // Cinza escuro
    borderRadius: 12,
    padding: 20,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 5,
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 22,
    fontWeight: "600",
    color: "#FFF",
    marginLeft: 12,
  },
  cardSubTitle: {
    fontSize: 18,
    fontWeight: "500",
    color: "#FFF",
    marginTop: 16,
    marginBottom: 8,
  },
  cardText: {
    fontSize: 16,
    color: "#D1D5DB",
    marginBottom: 4,
    lineHeight: 22,
  },
});
