import { 
  View, Text, StyleSheet, TextInput, Pressable, Keyboard, TouchableWithoutFeedback, Alert, StatusBar 
} from "react-native";
import { useState, useRef } from "react";

export default function App() {
  const [pesoUsuario, setPesoUsuario] = useState("");
  const [alturaUsuario, setAlturaUsuario] = useState("");
  const [indice, setIndice] = useState(null);
  const [textoClassificacao, setTextoClassificacao] = useState("");
  const [corFaixa, setCorFaixa] = useState("#9d4edd");

  const alturaRef = useRef(null);

  function calcularIndice() {
    Keyboard.dismiss();

    const p = parseFloat(pesoUsuario.replace(",", "."));
    const a = parseFloat(alturaUsuario.replace(",", "."));

    if (isNaN(p) || isNaN(a) || p <= 0 || a <= 0) {
      Alert.alert("Ops!", "Digite valores válidos para peso e altura.");
      setIndice(null);
      setTextoClassificacao("");
      return;
    }

    const resultado = p / (a * a);
    setIndice(resultado);

    if (resultado < 18.5) {
      setTextoClassificacao("Abaixo do peso");
      setCorFaixa("#4cc9f0");
    } else if (resultado <= 24.9) {
      setTextoClassificacao("Peso saudável");
      setCorFaixa("#4CAF50");
    } else if (resultado <= 29.9) {
      setTextoClassificacao("Sobrepeso");
      setCorFaixa("#ffb703");
    } else if (resultado <= 34.9) {
      setTextoClassificacao("Obesidade I");
      setCorFaixa("#fb8500");
    } else if (resultado <= 39.9) {
      setTextoClassificacao("Obesidade II");
      setCorFaixa("#d62828");
    } else {
      setTextoClassificacao("Obesidade III");
      setCorFaixa("#9d0208");
    }
  }

  function limparCampos() {
    setPesoUsuario("");
    setAlturaUsuario("");
    setIndice(null);
    setTextoClassificacao("");
    Keyboard.dismiss();
    Alert.alert("Pronto!", "Os campos foram limpos.");
  }

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View style={styles.app}>
        <StatusBar barStyle="light-content" backgroundColor="#0d0d0d" />

        <View style={styles.card}>
          <Text style={styles.titulo}>Descubra seu IMC</Text>
          <Text style={styles.subtitulo}>
            Informe seu peso e altura para calcular automaticamente.
          </Text>

          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder="Digite seu peso (kg, ex: 60.5)"
              keyboardType="numeric"
              value={pesoUsuario}
              onChangeText={setPesoUsuario}
              returnKeyType="next"
              onSubmitEditing={() => alturaRef.current.focus()}
              placeholderTextColor="#888"
            />
            <TextInput
              style={styles.input}
              placeholder="Digite sua altura (m, ex: 1.78)"
              keyboardType="numeric"
              value={alturaUsuario}
              onChangeText={setAlturaUsuario}
              ref={alturaRef}
              returnKeyType="done"
              onSubmitEditing={calcularIndice}
              placeholderTextColor="#888"
            />
          </View>

          <Pressable
            style={({ pressed }) => [
              styles.botao,
              pressed && styles.botaoPressionado,
            ]}
            onPress={calcularIndice}
          >
            <Text style={styles.botaoTexto}>CALCULAR</Text>
          </Pressable>

          {indice !== null && (
            <View style={styles.resultadoContainer}>
              <View style={styles.badge}>
                <Text style={styles.resultadoValor}>{indice.toFixed(2)}</Text>
              </View>
              <View
                style={[styles.faixaClassificacao, { backgroundColor: corFaixa }]}
              >
                <Text style={styles.resultadoClassificacao}>{textoClassificacao}</Text>
              </View>

              <Pressable
                style={({ pressed }) => [
                  styles.botaoLimpar,
                  pressed && styles.botaoLimparPressionado,
                ]}
                onPress={limparCampos}
              >
                <Text style={styles.botaoLimparTexto}>LIMPAR</Text>
              </Pressable>
            </View>
          )}
        </View>
      </View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  app: {
    flex: 1,
    backgroundColor: "#0d0d0d",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  card: {
    backgroundColor: "#1a1a1a",
    borderRadius: 25,
    padding: 35,
    width: "100%",
    maxWidth: 400,
    shadowColor: "#000",
    shadowOpacity: 0.4,
    shadowOffset: { width: 0, height: 8 },
    shadowRadius: 14,
    elevation: 8,
    alignItems: "center",
  },
  titulo: {
    fontSize: 28,
    fontWeight: "700",
    color: "#9d4edd",
    marginBottom: 10,
    textAlign: "center",
  },
  subtitulo: {
    fontSize: 15,
    color: "#bbb",
    textAlign: "center",
    marginBottom: 30,
  },
  inputContainer: {
    width: "100%",
    marginBottom: 25,
  },
  input: {
    backgroundColor: "#262626",
    height: 48,
    borderRadius: 10,
    paddingHorizontal: 15,
    fontSize: 16,
    borderColor: "#333",
    borderWidth: 1,
    color: "#f5f5f5",
    marginBottom: 14,
  },
  botao: {
    backgroundColor: "#9d4edd",
    width: "100%",
    height: 48,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 8,
  },
  botaoPressionado: {
    backgroundColor: "#7b2cbf",
    transform: [{ scale: 0.97 }],
  },
  botaoTexto: {
    fontSize: 17,
    color: "#fff",
    fontWeight: "600",
  },
  resultadoContainer: {
    marginTop: 28,
    alignItems: "center",
    width: "100%",
  },
  badge: {
    backgroundColor: "#2a2a2a",
    paddingHorizontal: 22,
    paddingVertical: 10,
    borderRadius: 40,
    marginBottom: 10,
  },
  resultadoValor: {
    fontSize: 38,
    color: "#9d4edd",
  },
  faixaClassificacao: {
    paddingVertical: 9,
    paddingHorizontal: 15,
    borderRadius: 10,
    marginBottom: 18,
  },
  resultadoClassificacao: {
    fontSize: 17,
    color: "#fff",
    textAlign: "center",
  },
  botaoLimpar: {
    backgroundColor: "#ef233c",
    width: "100%",
    height: 42,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  botaoLimparPressionado: {
    backgroundColor: "#d90429",
    transform: [{ scale: 0.97 }],
  },
  botaoLimparTexto: {
    fontSize: 15,
    color: "#fff",
    fontWeight: "600",
  },
});
