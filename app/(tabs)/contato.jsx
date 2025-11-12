import { Send } from "lucide-react-native";
import { useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Linking,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ContatoScreen() {
  const [telefone, setTelefone] = useState("+5581988612739");
  const [mensagem, setMensagem] = useState("");

  const handleSendWhatsApp = async () => {
    if (!telefone || !mensagem) {
      Alert.alert("Erro", "Por favor, preencha o telefone e a mensagem.");
      return;
    }

    // Formata o número para o padrão internacional (remove caracteres não numéricos e adiciona +55 se for BR)
    // Uma lógica simples:
    let numeroFormatado = telefone.replace(/\D/g, "");
    if (numeroFormatado.length === 11 && numeroFormatado.startsWith("55")) {
      // Já está quase certo, mas vamos garantir o +
      numeroFormatado = `+${numeroFormatado}`;
    } else if (numeroFormatado.length === 11 || numeroFormatado.length === 10) {
      // Assume que é BR sem o 55
      numeroFormatado = `+55${numeroFormatado}`;
    } else if (!numeroFormatado.startsWith("+")) {
      // Se não tem DDI, assume +55 (Brasil)
      numeroFormatado = `+55${numeroFormatado}`;
    }

    // Codifica a mensagem para a URL
    const textoMensagem = encodeURIComponent(mensagem);
    const url = `whatsapp://send?phone=${numeroFormatado}&text=${textoMensagem}`;

    try {
      const canOpen = await Linking.canOpenURL(url);
      if (canOpen) {
        await Linking.openURL(url);
        // Limpa os campos após o envio
        setTelefone("");
        setMensagem("");
      } else {
        Alert.alert("Erro", "WhatsApp não está instalado neste dispositivo.");
      }
    } catch (error) {
      Alert.alert("Erro", "Ocorreu um erro ao tentar abrir o WhatsApp.");
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.flex}
      >
        <ScrollView contentContainerStyle={styles.container}>
          <Text style={styles.title}>Contato via WhatsApp</Text>
          <Text style={styles.description}>
            Envie uma mensagem direta. Lembre-se de incluir o DDI (ex: +55) e o
            DDD.
          </Text>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Número (Ex: +5581999998888)</Text>
            <TextInput
              style={styles.input}
              placeholder="+55 81 99999-8888"
              placeholderTextColor="#9CA3AF"
              value={telefone}
              onChangeText={setTelefone}
              keyboardType="phone-pad"
              textContentType="telephoneNumber"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Mensagem</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Digite sua mensagem aqui..."
              placeholderTextColor="#9CA3AF"
              value={mensagem}
              onChangeText={setMensagem}
              multiline
            />
          </View>

          <TouchableOpacity
            style={styles.sendButton}
            onPress={handleSendWhatsApp}
          >
            <Send color="#FFF" size={20} style={styles.sendIcon} />
            <Text style={styles.sendButtonText}>Enviar Mensagem</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#1F2937" },
  flex: { flex: 1 },
  container: {
    flexGrow: 1,
    padding: 24,
  },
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
    marginBottom: 32,
    lineHeight: 22,
  },
  inputGroup: {
    marginBottom: 24,
  },
  label: {
    fontSize: 16,
    color: "#E5E7EB",
    marginBottom: 8,
  },
  input: {
    backgroundColor: "#374151",
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: "#FFF",
    borderWidth: 1,
    borderColor: "#4B5563",
  },
  textArea: {
    height: 120,
    textAlignVertical: "top", // Para Android
  },
  sendButton: {
    backgroundColor: "#4F46E5",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 16,
    borderRadius: 10,
    marginTop: 16,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 5,
  },
  sendIcon: {
    marginRight: 10,
  },
  sendButtonText: {
    fontSize: 18,
    color: "#FFF",
    fontWeight: "bold",
  },
});
