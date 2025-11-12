import { Image, ScrollView, StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <Image
          source={require("../../assets/images/minha_foto.jpg")}
          style={styles.image}
        />
        <Text style={styles.title}>João Nascimento</Text>
        <Text style={styles.description}>
          Desenvolvedor em formação, venha conhecer um pouco mais sobre minha
          trajetória, experiências e conhecimentos.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#1F2937", // Fundo escuro
  },
  container: {
    flexGrow: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  iconContainer: {
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: "#4F46E5", // Azul
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 8,
  },
  title: {
    fontSize: 40,
    fontWeight: "bold",
    color: "#FFF",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 20,
    color: "#93C5FD", // Azul claro
    marginBottom: 16,
  },
  description: {
    fontSize: 16,
    color: "#D1D5DB", // Cinza claro
    textAlign: "center",
    maxWidth: 320,
  },
  image: {
    width: 220,
    height: 220,
    borderRadius: 100,
    marginBottom: 12,
  },
});
