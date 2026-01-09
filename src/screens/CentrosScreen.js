import React, { useState, useMemo } from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  SafeAreaView,
  ActivityIndicator,
  Image,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import CentroItem from '../components/CentroItem';
import mockData from '../data/mockData.json';

const CentrosScreen = ({ navigation }) => {
  const [pesquisa, setPesquisa] = useState('');
  const [loading, setLoading] = useState(false);

  // Filtrar centros baseado na pesquisa
  const centrosFiltrados = useMemo(() => {
    if (!pesquisa.trim()) {
      return mockData.centros;
    }

    return mockData.centros.filter((centro) => {
      const textoPesquisa = pesquisa.toLowerCase();
      return (
        centro.nome.toLowerCase().includes(textoPesquisa) ||
        centro.localizacao.toLowerCase().includes(textoPesquisa) ||
        centro.contacto.includes(pesquisa) ||
        centro.servicos.some((servico) =>
          servico.toLowerCase().includes(textoPesquisa)
        )
      );
    });
  }, [pesquisa]);

  const handleCentroPress = (centro) => {
    // Navegação para detalhes do centro (futuro)
    console.log('Centro selecionado:', centro);
  };

  const renderCentro = ({ item }) => (
    <CentroItem
      id={item.id}
      nome={item.nome}
      localizacao={item.localizacao}
      contacto={item.contacto}
      servicos={item.servicos}
      onPress={() => handleCentroPress(item)}
    />
  );

  const renderListaVazia = () => (
    <View style={styles.emptyContainer}>
      <MaterialIcons name="location-off" size={48} color="#999" />
      <Text style={styles.emptyText}>Nenhum centro encontrado</Text>
      <Text style={styles.emptySubText}>
        Tente outra pesquisa com diferentes palavras-chave
      </Text>
    </View>
  );

  const renderHeader = () => (
    <View style={styles.header}>
      <View style={styles.headerImageContainer}>
        <Image
          source={{ uri: 'https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=400&h=200&fit=crop' }}
          style={styles.headerImage}
          resizeMode="cover"
        />
      </View>
      <View style={styles.headerTextContainer}>
        <Text style={styles.titulo}>Centros de Saúde Maternal</Text>
        <Text style={styles.subtitulo}>Província do Bié</Text>
        <Text style={styles.descricao}>
          Encontre facilmente os principais centros de saúde especializados em cuidados maternais na Província do Bié. Cada centro oferece serviços específicos para apoiar você durante a gravidez e após o parto. Utilize a pesquisa para encontrar o centro mais próximo ou que ofereça o serviço que você precisa.
        </Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.pesquisaContainer}>
        <MaterialIcons name="search" size={20} color="#999" style={styles.pesquisaIcon} />
        <TextInput
          style={styles.pesquisaInput}
          placeholder="Pesquisar centro, serviço..."
          placeholderTextColor="#999"
          value={pesquisa}
          onChangeText={setPesquisa}
        />
      </View>

      {loading && (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#2E7D32" />
        </View>
      )}

      {!loading && (
        <>
          {renderHeader()}
          <FlatList
            data={centrosFiltrados}
            renderItem={renderCentro}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.listContent}
            ListEmptyComponent={renderListaVazia}
            scrollEnabled={true}
            showsVerticalScrollIndicator={true}
          />
        </>
      )}

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Total de centros: {centrosFiltrados.length}
        </Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  pesquisaContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  pesquisaIcon: {
    marginRight: 8,
  },
  pesquisaInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#D0D0D0',
    borderRadius: 25,
    paddingHorizontal: 16,
    paddingVertical: 10,
    fontSize: 14,
    backgroundColor: '#F9F9F9',
    color: '#2C3E50',
    fontWeight: '700',
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
  },
  headerImageContainer: {
    width: '100%',
    alignItems: 'center',
    marginBottom: 16,
  },
  headerImage: {
    width: '100%',
    maxWidth: 400,
    height: 150,
    borderRadius: 12,
    backgroundColor: '#E8F5E9',
  },
  headerTextContainer: {
    width: '100%',
    alignItems: 'center',
    marginBottom: 8,
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1B5E20',
    marginBottom: 6,
    textAlign: 'center',
  },
  subtitulo: {
    fontSize: 15,
    color: '#1B5E20',
    marginBottom: 12,
    fontWeight: '700',
    textAlign: 'center',
  },
  descricao: {
    fontSize: 14,
    color: '#2C3E50',
    fontWeight: '700',
    lineHeight: 20,
    textAlign: 'center',
  },
  listContent: {
    paddingTop: 8,
    paddingBottom: 16,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2C3E50',
    marginBottom: 8,
    textAlign: 'center',
  },
  emptySubText: {
    fontSize: 14,
    color: '#2C3E50',
    fontWeight: '700',
    textAlign: 'center',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  footer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#E8F5E9',
    borderTopWidth: 1,
    borderTopColor: '#C8E6C9',
    alignItems: 'center',
  },
  footerText: {
    fontSize: 12,
    color: '#1B5E20',
    fontWeight: '700',
  },
});

export default CentrosScreen;
