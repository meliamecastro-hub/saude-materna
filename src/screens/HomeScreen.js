import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Image,
  Platform,
} from 'react-native';
import { FontAwesome5, MaterialIcons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');


const COLORS = {
  primary: '#2E7D32',      
  primaryLight: '#81C784', 
  primaryDark: '#1B5E20',  
  accent: '#FF6B6B',       
  background: '#FAFBFC',   
  surface: '#FFFFFF',      
  text: '#2C3E50',         
  textSecondary: '#7F8C8D',
  border: '#ECF0F1',       
  success: '#27AE60',      
  warning: '#F39C12',      
  info: '#3498DB',       
};

const HomeScreen = ({ navigation }) => {
  const handleNavigateCentros = () => {
    navigation.navigate('Centros');
  };

  const handleNavigateEducativo = () => {
    navigation.navigate('Educativo');
  };

  const dicas = [
    {
      id: '1',
      icon: 'tint',
      iconLib: 'FontAwesome5',
      titulo: 'Hidratação',
      descricao: 'Beba 8-10 copos de água por dia para manter-se hidratada. A hidratação adequada é essencial para o desenvolvimento saudável do bebé e para o bem-estar da mãe durante toda a gravidez.',
      cor: COLORS.info,
    },
    {
      id: '2',
      icon: 'apple-alt',
      iconLib: 'FontAwesome5',
      titulo: 'Nutrição',
      descricao: 'Consuma alimentos ricos em ferro, ácido fólico e cálcio. Uma alimentação equilibrada garante os nutrientes necessários para você e seu bebé crescerem saudáveis.',
      cor: COLORS.success,
    },
    {
      id: '3',
      icon: 'bed',
      iconLib: 'FontAwesome5',
      titulo: 'Descanso',
      descricao: 'Durma 7-9 horas por noite. O descanso adequado é fundamental para a recuperação do corpo e para o desenvolvimento do bebé durante a gravidez.',
      cor: COLORS.warning,
    },
    {
      id: '4',
      icon: 'walking',
      iconLib: 'FontAwesome5',
      titulo: 'Movimento',
      descricao: 'Pratique exercícios leves por 30 minutos diariamente. Caminhadas, ioga e natação são excelentes opções para manter-se ativa e saudável.',
      cor: COLORS.primaryLight,
    },
  ];

  const acoesRapidas = [
    {
      id: '1',
      icon: 'book',
      iconLib: 'FontAwesome5',
      titulo: 'Conteúdos Educativos',
      descricao: 'Acesse artigos, dicas e guias completos sobre cuidados pré-natais, nutrição, exercícios e muito mais. Informações validadas por profissionais de saúde.',
      cor: COLORS.info,
      onPress: handleNavigateEducativo,
      gradient: ['#E3F2FD', '#BBDEFB'],
    },
    {
      id: '2',
      icon: 'hospital',
      iconLib: 'FontAwesome5',
      titulo: 'Centros de Saúde',
      descricao: 'Encontre facilmente centros de saúde próximos na Província do Bié. Veja contactos, serviços disponíveis e localização de cada centro.',
      cor: COLORS.success,
      onPress: handleNavigateCentros,
      gradient: ['#E8F5E9', '#C8E6C9'],
    },
  ];

  const numColunas = 2;
  const larguraCard = (width - 48) / numColunas;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        scrollEventThrottle={16}
      >
        {/* Header Hero Section */}
        <View style={styles.heroSection}>
          <View style={styles.heroContent}>
            <View style={styles.heroImageContainer}>
              <Image
                source={{ uri: 'https://img.freepik.com/vetores-premium/mulher-gravida-feliz-segurando-a-barriga-em-um-fundo-com-folhas-o-nascimento-da-vida-gravidez-e-maternidade-gravidez-feliz_454120-283.jpg?w=1380' }}
                style={styles.heroImage}
                resizeMode="cover"
              />
            </View>
            <View style={styles.heroTextContainer}>
              <Text style={styles.heroTitle}>Saúde Materna</Text>
              <Text style={styles.heroSubtitle}>
                Seu companheiro confiável durante a gravidez
              </Text>
              <Text style={styles.heroDescription}>
                Uma plataforma completa desenvolvida para apoiar mulheres grávidas e mães recentes na Província do Bié, oferecendo informações essenciais sobre cuidados pré-natais, centros de saúde locais e orientações validadas por profissionais.
              </Text>
            </View>
          </View>
        </View>

        {/* Ações Rápidas - Cards Grandes */}
        <View style={styles.secaoAcoes}>
          <Text style={styles.secaoTitulo}>Ações Rápidas</Text>

          {acoesRapidas.map((acao) => (
            <TouchableOpacity
              key={acao.id}
              style={[styles.acaoCard, { borderLeftColor: acao.cor }]}
              onPress={acao.onPress}
              activeOpacity={0.7}
            >
              <View style={styles.acaoCardContent}>
                <View style={[styles.acaoIcon, { backgroundColor: acao.cor + '15' }]}>
                  {acao.iconLib === 'FontAwesome5' ? (
                    <FontAwesome5 name={acao.icon} size={24} color={acao.cor} />
                  ) : (
                    <MaterialIcons name={acao.icon} size={24} color={acao.cor} />
                  )}
                </View>

                <View style={styles.acaoTexto}>
                  <Text style={styles.acaoTitulo}>{acao.titulo}</Text>
                  <Text style={styles.acaoDescricao}>{acao.descricao}</Text>
                </View>

                <View style={styles.acaoSeta}>
                  <Text style={[styles.setaIcon, { color: acao.cor }]}>→</Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Dicas Rápidas */}
        <View style={styles.secaoDicas}>
          <View style={styles.secaoHeader}>
            <Text style={styles.secaoTitulo}>Dicas do Dia</Text>
            <View style={styles.dicasIndicador} />
          </View>

          <View style={styles.gridDicas}>
            {dicas.map((dica) => (
              <View
                key={dica.id}
                style={[styles.dicaCard, { width: larguraCard }]}
              >
                <View style={[styles.dicaIndicador, { backgroundColor: dica.cor }]} />
                
                <View style={[styles.dicaIconContainer, { backgroundColor: dica.cor + '15' }]}>
                  {dica.iconLib === 'FontAwesome5' ? (
                    <FontAwesome5 name={dica.icon} size={28} color={dica.cor} />
                  ) : (
                    <MaterialIcons name={dica.icon} size={28} color={dica.cor} />
                  )}
                </View>
                
                <Text style={styles.dicaTitulo}>{dica.titulo}</Text>
                
                <Text style={styles.dicaDescricao}>{dica.descricao}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Seção Informativa */}
        <View style={styles.secaoInfo}>
          <Text style={styles.secaoTitulo}>Por Que Este App?</Text>
          <Text style={styles.secaoDescricao}>
            Desenvolvido especificamente para atender às necessidades das mulheres grávidas e mães na Província do Bié, nosso aplicativo oferece recursos essenciais para uma gravidez saudável e informada.
          </Text>

          <View style={[styles.infoCard, { borderTopColor: COLORS.info }]}>
            <View style={styles.infoIconContainer}>
              <MaterialIcons name="verified" size={32} color={COLORS.info} />
            </View>
            <Text style={styles.infoTitulo}>Informação Confiável</Text>
            <Text style={styles.infoTexto}>
              Todo o conteúdo disponível foi validado por profissionais de saúde qualificados. Oferecemos informações precisas e atualizadas sobre cuidados pré-natais, nutrição, exercícios e sinais de alerta durante a gravidez.
            </Text>
          </View>

          <View style={[styles.infoCard, { borderTopColor: COLORS.success }]}>
            <View style={styles.infoIconContainer}>
              <MaterialIcons name="location-on" size={32} color={COLORS.success} />
            </View>
            <Text style={styles.infoTitulo}>Centros Locais</Text>
            <Text style={styles.infoTexto}>
              Encontre facilmente centros de saúde próximos a você na Província do Bié. Nossa base de dados inclui contactos, serviços disponíveis e localização precisa de cada centro, facilitando o acesso aos cuidados de saúde materna.
            </Text>
          </View>

          <View style={[styles.infoCard, { borderTopColor: COLORS.warning }]}>
            <View style={styles.infoIconContainer}>
              <MaterialIcons name="support-agent" size={32} color={COLORS.warning} />
            </View>
            <Text style={styles.infoTitulo}>Apoio Contínuo</Text>
            <Text style={styles.infoTexto}>
              Receba dicas e orientações atualizadas regularmente. Nosso objetivo é acompanhá-la em todas as etapas da gravidez, desde os primeiros meses até o pós-parto, oferecendo suporte contínuo e informações relevantes.
            </Text>
          </View>
        </View>

        {/* Footer CTA */}
        <View style={styles.ctaSection}>
          <View style={styles.ctaCard}>
            <Text style={styles.ctaTitle}>Precisa de Ajuda?</Text>
            <Text style={styles.ctaText}>
              Se tiver dúvidas ou precisar de orientação, visite os centros de saúde recomendados na Província do Bié ou consulte nossos conteúdos educativos completos. Estamos aqui para apoiá-la em cada etapa desta jornada especial.
            </Text>
            <Text style={styles.ctaNote}>
              Lembre-se: Este aplicativo fornece informações educacionais. Sempre consulte um profissional de saúde qualificado para diagnóstico e tratamento.
            </Text>
          </View>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <View style={styles.footerDivider} />
          <Text style={styles.footerText}>Versão 1.0.0</Text>
          <Text style={styles.footerSubtext}>Saúde Materna Platforma • Trabalho do fim da disciplina opcional</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    paddingBottom: 32,
  },

  // Hero Section
  heroSection: {
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 24,
    backgroundColor: COLORS.surface,
  },
  heroContent: {
    alignItems: 'center',
  },
  heroImageContainer: {
    width: '100%',
    alignItems: 'center',
    marginBottom: 20,
  },
  heroImage: {
    width: '100%',
    maxWidth: 400,
    height: 200,
    borderRadius: 16,
    backgroundColor: COLORS.border,
  },
  heroTextContainer: {
    width: '100%',
    alignItems: 'center',
  },
  heroTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: COLORS.text,
    marginBottom: 8,
    textAlign: 'center',
  },
  heroSubtitle: {
    fontSize: 16,
    color: COLORS.primary,
    textAlign: 'center',
    fontWeight: '600',
    marginBottom: 12,
  },
  heroDescription: {
    fontSize: 14,
    color: COLORS.text,
    fontWeight: '700',
    textAlign: 'center',
    lineHeight: 22,
    paddingHorizontal: 8,
  },

  // Seção Ações
  secaoAcoes: {
    paddingHorizontal: 16,
    marginTop: 8,
    marginBottom: 24,
  },
  acaoCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    borderLeftWidth: 5,
    marginBottom: 12,
    overflow: 'hidden',
    ...Platform.select({
      ios: {
        shadowColor: COLORS.text,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.08,
        shadowRadius: 12,
      },
      android: {
        elevation: 3,
      },
    }),
  },
  acaoCardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  acaoIcon: {
    width: 56,
    height: 56,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  acaoTexto: {
    flex: 1,
  },
  acaoTitulo: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 3,
  },
  acaoDescricao: {
    fontSize: 13,
    color: COLORS.text,
    fontWeight: '700',
  },
  acaoSeta: {
    paddingLeft: 8,
  },
  setaIcon: {
    fontSize: 24,
    fontWeight: '300',
  },

  // Seção Dicas
  secaoDicas: {
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  secaoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  dicasIndicador: {
    width: 4,
    height: 20,
    backgroundColor: COLORS.primary,
    borderRadius: 2,
    marginLeft: 8,
  },
  gridDicas: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  dicaCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 14,
    padding: 14,
    marginBottom: 12,
    alignItems: 'center',
    ...Platform.select({
      ios: {
        shadowColor: COLORS.text,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.06,
        shadowRadius: 8,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  dicaIndicador: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 4,
    borderTopLeftRadius: 14,
    borderTopRightRadius: 14,
  },
  dicaIconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 12,
  },
  dicaTitulo: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 4,
    textAlign: 'center',
  },
  dicaDescricao: {
    fontSize: 13,
    color: COLORS.text,
    fontWeight: '700',
    textAlign: 'center',
    lineHeight: 20,
    marginTop: 4,
  },

  // Seção Informativa
  secaoInfo: {
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  secaoTitulo: {
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.text,
    marginBottom: 8,
  },
  secaoDescricao: {
    fontSize: 14,
    color: COLORS.text,
    fontWeight: '700',
    lineHeight: 20,
    marginBottom: 16,
  },
  infoCard: {
    backgroundColor: COLORS.surface,
    borderTopWidth: 4,
    borderRadius: 12,
    padding: 16,
    marginBottom: 10,
    ...Platform.select({
      ios: {
        shadowColor: COLORS.text,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 6,
      },
      android: {
        elevation: 1,
      },
    }),
  },
  infoIconContainer: {
    alignItems: 'center',
    marginBottom: 12,
  },
  infoTitulo: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 6,
  },
  infoTexto: {
    fontSize: 14,
    color: COLORS.text,
    fontWeight: '700',
    lineHeight: 22,
  },

  // CTA Section
  ctaSection: {
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  ctaCard: {
    backgroundColor: COLORS.primary,
    borderRadius: 16,
    padding: 20,
    ...Platform.select({
      ios: {
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.15,
        shadowRadius: 16,
      },
      android: {
        elevation: 6,
      },
    }),
  },
  ctaTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.surface,
    marginBottom: 8,
  },
  ctaText: {
    fontSize: 14,
    color: COLORS.surface,
    fontWeight: '700',
    opacity: 0.95,
    lineHeight: 22,
    marginBottom: 12,
  },
  ctaNote: {
    fontSize: 12,
    color: COLORS.surface,
    fontWeight: '700',
    opacity: 0.9,
    lineHeight: 18,
    fontStyle: 'italic',
    marginTop: 8,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.2)',
  },

  // Footer
  footer: {
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  footerDivider: {
    width: 40,
    height: 4,
    backgroundColor: COLORS.border,
    borderRadius: 2,
    marginBottom: 12,
  },
  footerText: {
    fontSize: 12,
    color: COLORS.text,
    fontWeight: '700',
    marginBottom: 2,
  },
  footerSubtext: {
    fontSize: 11,
    color: COLORS.text,
    fontWeight: '700',
    opacity: 0.8,
  },
});

export default HomeScreen;
