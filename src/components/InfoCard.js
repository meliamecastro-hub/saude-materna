import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Platform,
} from 'react-native';
import { FontAwesome5, MaterialIcons } from '@expo/vector-icons';

const InfoCard = ({ id, titulo, categoria, conteudo, onPress, index }) => {
  // Paleta de cores para categorias
  const categoriaCores = {
    'Pré-natal': { bg: '#E3F2FD', cor: '#1976D2', icon: 'baby', iconLib: 'FontAwesome5' },
    'Nutrição': { bg: '#F3E5F5', cor: '#7B1FA2', icon: 'restaurant-menu', iconLib: 'MaterialIcons' },
    'Exercício': { bg: '#E8F5E9', cor: '#388E3C', icon: 'fitness-center', iconLib: 'MaterialIcons' },
    'Saúde': { bg: '#FCE4EC', cor: '#C2185B', icon: 'favorite', iconLib: 'MaterialIcons' },
    'Parto': { bg: '#F1F8E9', cor: '#558B2F', icon: 'child-care', iconLib: 'MaterialIcons' },
    'Saúde Mental': { bg: '#E0F2F1', cor: '#00796B', icon: 'psychology', iconLib: 'MaterialIcons' },
  };

  const categoria_info = categoriaCores[categoria] || { bg: '#ECEFF1', cor: '#455A64', icon: '📖' };

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
      activeOpacity={0.7}
    >
      {/* Top Border Accent */}
      <View style={[styles.topBar, { backgroundColor: categoria_info.cor }]} />

      {/* Badge Categoria */}
      <View style={[styles.badge, { backgroundColor: categoria_info.bg }]}>
        <View style={styles.badgeContent}>
          {categoria_info.iconLib === 'FontAwesome5' ? (
            <FontAwesome5 name={categoria_info.icon} size={12} color={categoria_info.cor} style={styles.badgeIcon} />
          ) : (
            <MaterialIcons name={categoria_info.icon} size={14} color={categoria_info.cor} style={styles.badgeIcon} />
          )}
          <Text style={[styles.badgeText, { color: categoria_info.cor }]}>
            {categoria}
          </Text>
        </View>
      </View>

      {/* Conteúdo */}
      <View style={styles.content}>
        <Text style={styles.titulo} numberOfLines={2}>
          {titulo}
        </Text>

        <Text style={styles.conteudo} numberOfLines={4}>
          {conteudo}
        </Text>

        {/* CTA */}
        <View style={styles.cta}>
          <Text style={[styles.ctaText, { color: categoria_info.cor }]}>Leia Mais →</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    marginBottom: 12,
    marginHorizontal: 16,
    overflow: 'hidden',
    ...Platform.select({
      ios: {
        shadowColor: '#2C3E50',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.08,
        shadowRadius: 12,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  topBar: {
    height: 4,
  },
  badge: {
    alignSelf: 'flex-start',
    marginHorizontal: 16,
    marginTop: 12,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  badgeContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  badgeIcon: {
    marginRight: 6,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '700',
  },
  content: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  titulo: {
    fontSize: 16,
    fontWeight: '800',
    color: '#2C3E50',
    marginBottom: 8,
    lineHeight: 22,
  },
  conteudo: {
    fontSize: 14,
    color: '#2C3E50',
    fontWeight: '700',
    lineHeight: 22,
    marginBottom: 12,
  },
  cta: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  ctaText: {
    fontSize: 13,
    fontWeight: '700',
  },
});

export default InfoCard;
