import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  ScrollView,
  SafeAreaView,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import axios from 'axios';
import { API_URL } from './config';

export default function App() {
  const [cidade, setCidade] = useState('Praia Grande,BR');
  const [dados, setDados] = useState(null);
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState(null);

  const buscarClima = async () => {
    if (!cidade.trim()) {
      setErro('Por favor, digite o nome da cidade');
      return;
    }

    setLoading(true);
    setErro(null);
    setDados(null);

    try {
      const response = await axios.get(API_URL, {
        params: { cidade: cidade.trim() },
      });

      // Validar dados recebidos
      const dadosRecebidos = response.data;
      if (dadosRecebidos && dadosRecebidos.cidade) {
        setDados(dadosRecebidos);
      } else {
        setErro('Dados inválidos recebidos do servidor');
      }
    } catch (error) {
      if (error.response) {
        // Erro com resposta do servidor
        setErro(
          error.response.data?.mensagem ||
            `Erro: ${error.response.status} - ${error.response.statusText}`
        );
      } else if (error.request) {
        // Erro de conexão
        setErro(
          'Não foi possível conectar ao servidor. Verifique se o backend está rodando e a URL está correta.'
        );
      } else {
        // Outro erro
        setErro('Erro inesperado ao buscar dados do clima');
      }
      console.error('Erro ao buscar clima:', error);
    } finally {
      setLoading(false);
    }
  };

  const getRiscoColor = (risco) => {
    switch (risco) {
      case 'baixo':
        return '#4CAF50'; // Verde
      case 'moderado':
        return '#FF9800'; // Laranja
      case 'alto':
        return '#F44336'; // Vermelho
      default:
        return '#9E9E9E'; // Cinza
    }
  };

  const getRiscoTexto = (risco) => {
    switch (risco) {
      case 'baixo':
        return 'BAIXO';
      case 'moderado':
        return 'MODERADO';
      case 'alto':
        return 'ALTO';
      default:
        return risco?.toUpperCase() || 'N/A';
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Monitoramento de Alagamento</Text>
          <Text style={styles.subtitle}>Sistema de Alertas Meteorológicos</Text>
        </View>

        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Digite a cidade (ex: Praia Grande,BR)"
            placeholderTextColor="#888"
            value={cidade}
            onChangeText={setCidade}
            editable={!loading}
          />
          <TouchableOpacity
            style={[styles.button, loading && styles.buttonDisabled]}
            onPress={buscarClima}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.buttonText}>Buscar</Text>
            )}
          </TouchableOpacity>
        </View>

        {erro && (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>{erro}</Text>
          </View>
        )}

        {dados && !loading && (
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>
                {dados.cidade}, {dados.pais}
              </Text>
              <Text style={styles.cardDescription}>
                {dados.descricao || 'Sem descrição'}
              </Text>
            </View>

            <View style={styles.infoGrid}>
              <View style={styles.infoItem}>
                <Text style={styles.infoLabel}>Temperatura</Text>
                <Text style={styles.infoValue}>{dados.temperatura}°C</Text>
              </View>

              <View style={styles.infoItem}>
                <Text style={styles.infoLabel}>Umidade</Text>
                <Text style={styles.infoValue}>{dados.umidade}%</Text>
              </View>

              <View style={styles.infoItem}>
                <Text style={styles.infoLabel}>Chuva (1h)</Text>
                <Text style={styles.infoValue}>
                  {typeof dados.chuva_ultima_hora === 'number' 
                    ? dados.chuva_ultima_hora.toFixed(1) 
                    : '0.0'} mm
                </Text>
              </View>
            </View>

            <View style={styles.riscoContainer}>
              <Text style={styles.riscoLabel}>Risco de Alagamento</Text>
              <View
                style={[
                  styles.riscoBadge,
                  { backgroundColor: getRiscoColor(dados.risco_alagamento) },
                ]}
              >
                <Text style={styles.riscoText}>
                  {getRiscoTexto(dados.risco_alagamento)}
                </Text>
              </View>
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
  },
  scrollContent: {
    padding: 20,
    paddingTop: 40,
  },
  header: {
    marginBottom: 30,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#B0B0B0',
    textAlign: 'center',
  },
  inputContainer: {
    marginBottom: 20,
  },
  input: {
    backgroundColor: '#1E1E1E',
    color: '#fff',
    padding: 15,
    borderRadius: 10,
    fontSize: 16,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#333',
  },
  button: {
    backgroundColor: '#2196F3',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 50,
  },
  buttonDisabled: {
    backgroundColor: '#555',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  errorContainer: {
    backgroundColor: '#F44336',
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
  },
  errorText: {
    color: '#fff',
    fontSize: 14,
    textAlign: 'center',
  },
  card: {
    backgroundColor: '#1E1E1E',
    borderRadius: 15,
    padding: 20,
    marginTop: 10,
    borderWidth: 1,
    borderColor: '#333',
  },
  cardHeader: {
    marginBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
    paddingBottom: 15,
  },
  cardTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5,
  },
  cardDescription: {
    fontSize: 14,
    color: '#B0B0B0',
    textTransform: 'capitalize',
  },
  infoGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
    flexWrap: 'wrap',
  },
  infoItem: {
    flex: 1,
    minWidth: '30%',
    marginBottom: 15,
    alignItems: 'center',
  },
  infoLabel: {
    fontSize: 12,
    color: '#B0B0B0',
    marginBottom: 5,
    textAlign: 'center',
  },
  infoValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2196F3',
    textAlign: 'center',
  },
  riscoContainer: {
    alignItems: 'center',
    marginTop: 10,
  },
  riscoLabel: {
    fontSize: 14,
    color: '#B0B0B0',
    marginBottom: 10,
  },
  riscoBadge: {
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 20,
    minWidth: 150,
    alignItems: 'center',
  },
  riscoText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
});

