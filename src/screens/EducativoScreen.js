import React, { useState, useMemo } from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  SafeAreaView,
  SectionList,
  Image,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import InfoCard from '../components/InfoCard';
import mockData from '../data/mockData.json';

const EducativoScreen = ({ navigation }) => {
  const [pesquisa, setPesquisa] = useState('');

  // Agrupar artigos por categoria
  const artigosPorCategoria = useMemo(() => {
    const grupos = {};

    mockData.artigos.forEach((artigo) => {
      if (!grupos[artigo.categoria]) {
        grupos[artigo.categoria] = [];
      }
      grupos[artigo.categoria].push(artigo);
    });

    // Converter para array de seções
    return Object.keys(grupos)
      .sort()
      .map((categoria) => ({
        title: categoria,
        data: grupos[categoria],
      }))
      .map((secao) => ({
        ...secao,
        data: pesquisa.trim()
          ? secao.data.filter(
              (artigo) =>
                artigo.titulo.toLowerCase().includes(pesquisa.toLowerCase()) ||
                artigo.conteudo
                  .toLowerCase()
                  .includes(pesquisa.toLowerCase())
            )
          : secao.data,
      }))
      .filter((secao) => secao.data.length > 0);
  }, [pesquisa]);

  const handleArtigoPress = (artigo) => {
    // Futura navegação para detalhes do artigo
    console.log('Artigo selecionado:', artigo);
  };

  const renderArtigo = ({ item, index }) => (
    <InfoCard
      id={item.id}
      titulo={item.titulo}
      categoria={item.categoria}
      conteudo={item.conteudo}
      onPress={() => handleArtigoPress(item)}
      index={index}
    />
  );

  const renderSectionHeader = ({ section: { title } }) => (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <View style={styles.sectionLine} />
    </View>
  );

  const renderListaVazia = () => (
    <View style={styles.emptyContainer}>
      <MaterialIcons name="search-off" size={48} color="#999" />
      <Text style={styles.emptyText}>Nenhum artigo encontrado</Text>
      <Text style={styles.emptySubText}>
        Tente outra pesquisa com diferentes palavras-chave
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Cabeçalho com Pesquisa */}
      <View style={styles.headerSection}>
        <View style={styles.headerImageContainer}>
          <Image
            source={{ uri: 'https://img.freepik.com/vetores-premium/yoga-para-mulheres-gravidas-yoga-e-esportes-para-mulheres-gravidas-banner-em-cores-azuis-para-seu-projeto-ilustracao-vetorial-no-estilo-cartoon_174639-53432.jpg' }}
            style={styles.headerImage}
            resizeMode="cover"
          />
        </View>
        <View style={styles.headerTextContainer}>
          <Text style={styles.titulo}>Conteúdos Educativos</Text>
          <Text style={styles.subtitulo}>
            Informações pré-natais essenciais para uma gravidez saudável
          </Text>
          <Text style={styles.descricao}>
            Explore artigos completos sobre cuidados pré-natais, nutrição adequada, exercícios seguros, sinais de alerta e muito mais. Todo o conteúdo foi desenvolvido com base em orientações de profissionais de saúde para apoiá-la durante esta jornada especial.
          </Text>
        </View>

        <View style={styles.pesquisaContainer}>
          <MaterialIcons name="search" size={20} color="#999" style={styles.pesquisaIcon} />
          <TextInput
            style={styles.pesquisaInput}
            placeholder="Pesquisar artigo ou dica..."
            placeholderTextColor="#999"
            value={pesquisa}
            onChangeText={setPesquisa}
          />
        </View>
      </View>

      {/* Lista de Artigos */}
      {artigosPorCategoria.length > 0 ? (
        <SectionList
          sections={artigosPorCategoria}
          keyExtractor={(item) => item.id}
          renderItem={renderArtigo}
          renderSectionHeader={renderSectionHeader}
          contentContainerStyle={styles.listContent}
          scrollEnabled={true}
          showsVerticalScrollIndicator={true}
        />
      ) : (
        renderListaVazia()
      )}

      {/* Footer com Estatísticas */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Total de artigos: {mockData.artigos.length} | Filtrados:{' '}
          {artigosPorCategoria.reduce((sum, sec) => sum + sec.data.length, 0)}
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
  headerSection: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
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
    marginBottom: 16,
  },
  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#1B5E20',
    marginBottom: 6,
    textAlign: 'center',
  },
  subtitulo: {
    fontSize: 15,
    color: '#1B5E20',
    marginBottom: 8,
    fontWeight: '700',
    textAlign: 'center',
  },
  descricao: {
    fontSize: 14,
    color: '#2C3E50',
    fontWeight: '700',
    lineHeight: 20,
    marginBottom: 4,
    textAlign: 'center',
  },
  pesquisaContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#D0D0D0',
    borderRadius: 25,
    backgroundColor: '#F9F9F9',
    paddingHorizontal: 16,
  },
  pesquisaIcon: {
    marginRight: 8,
  },
  pesquisaInput: {
    flex: 1,
    paddingVertical: 11,
    fontSize: 14,
    color: '#2C3E50',
    fontWeight: '700',
  },
  listContent: {
    paddingTop: 8,
    paddingBottom: 16,
  },
  sectionHeader: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#E8F5E9',
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1B5E20',
    marginBottom: 6,
  },
  sectionLine: {
    height: 3,
    backgroundColor: '#4CAF50',
    borderRadius: 1.5,
    width: '30%',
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

export default EducativoScreen;
