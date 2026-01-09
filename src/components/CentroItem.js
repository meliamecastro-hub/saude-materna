import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Linking,
  Platform,
} from 'react-native';
import { FontAwesome5, MaterialIcons } from '@expo/vector-icons';

const CentroItem = ({ id, nome, localizacao, contacto, servicos, onPress }) => {
  const handleCall = () => {
    const phoneUrl = `tel:${contacto.replace(/\s+/g, '')}`;
    Linking.openURL(phoneUrl).catch(() => {
      console.log('Não foi possível abrir o marcador de telefone');
    });
  };

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
      activeOpacity={0.7}
    >
      {/* Header com Ícone */}
      <View style={styles.header}>
        <View style={styles.iconContainer}>
          <FontAwesome5 name="hospital" size={24} color="#1976D2" />
        </View>
        <View style={styles.headerInfo}>
          <Text style={styles.nome} numberOfLines={1}>
            {nome}
          </Text>
          <Text style={styles.localizacao} numberOfLines={1}>
            {localizacao}
          </Text>
        </View>
      </View>

      {/* Informações de Contato */}
      <View style={styles.contactSection}>
        <TouchableOpacity onPress={handleCall} style={styles.infoItem}>
          <MaterialIcons name="phone" size={20} color="#1976D2" style={styles.infoIcon} />
          <View style={styles.contactInfo}>
            <Text style={styles.contactLabel}>Contacto:</Text>
            <Text style={[styles.infoText, styles.contactoLink]} numberOfLines={1}>
              {contacto}
            </Text>
          </View>
        </TouchableOpacity>
        <View style={styles.infoItem}>
          <MaterialIcons name="location-on" size={20} color="#1976D2" style={styles.infoIcon} />
          <View style={styles.contactInfo}>
            <Text style={styles.contactLabel}>Localização:</Text>
            <Text style={styles.infoText} numberOfLines={2}>
              {localizacao}
            </Text>
          </View>
        </View>
      </View>

      {/* Serviços */}
      {servicos && servicos.length > 0 && (
        <View style={styles.servicoSecao}>
          <Text style={styles.servicoHeader}>Serviços Disponíveis</Text>
          <View style={styles.servicosList}>
            {servicos.slice(0, 3).map((servico, index) => (
              <View key={index} style={styles.servicoBadge}>
                <Text style={styles.servicoTexto}>✓ {servico}</Text>
              </View>
            ))}
            {servicos.length > 3 && (
              <View style={styles.moreBadge}>
                <Text style={styles.moreBadgeText}>+{servicos.length - 3}</Text>
              </View>
            )}
          </View>
        </View>
      )}

      {/* CTA */}
      <View style={styles.cta}>
        <Text style={styles.ctaText}>Ver Detalhes →</Text>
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomColor: '#ECEFF1',
    borderBottomWidth: 1,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#E3F2FD',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  headerInfo: {
    flex: 1,
  },
  nome: {
    fontSize: 16,
    fontWeight: '800',
    color: '#2C3E50',
    marginBottom: 4,
  },
  localizacao: {
    fontSize: 12,
    color: '#2C3E50',
    fontWeight: '700',
  },
  contactSection: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  infoIcon: {
    marginRight: 12,
    width: 24,
  },
  contactInfo: {
    flex: 1,
  },
  contactLabel: {
    fontSize: 12,
    color: '#2C3E50',
    fontWeight: '700',
    marginBottom: 2,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  infoText: {
    fontSize: 14,
    color: '#2C3E50',
    fontWeight: '700',
    lineHeight: 20,
  },
  contactoLink: {
    color: '#1976D2',
    fontWeight: '700',
  },
  servicoSecao: {
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  servicoHeader: {
    fontSize: 12,
    fontWeight: '700',
    color: '#263238',
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  servicosList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 12,
  },
  servicoBadge: {
    backgroundColor: '#F0F4C3',
    borderColor: '#C0CA33',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
    marginRight: 8,
    marginBottom: 8,
  },
  servicoTexto: {
    fontSize: 11,
    fontWeight: '700',
    color: '#2C3E50',
  },
  moreBadge: {
    backgroundColor: '#ECEFF1',
    borderColor: '#90A4AE',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  moreBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#2C3E50',
  },
  cta: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopColor: '#ECEFF1',
    borderTopWidth: 1,
    alignItems: 'flex-end',
  },
  ctaText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1976D2',
  },
});

export default CentroItem;
