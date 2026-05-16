import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADIUS, SHADOW, SPACING } from '../constants/theme';

export default function ApiEventCard({ title, city, price, rating, imageUrl, cardWidth, onPress }) {
  return (
    <TouchableOpacity activeOpacity={0.84} onPress={onPress} style={[styles.card, { width: cardWidth }]}>
      <Image source={{ uri: imageUrl }} style={styles.image} resizeMode="cover" />
      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={2}>{title}</Text>
        <View style={styles.metaRow}>
          <View style={styles.metaItem}>
            <Ionicons name="location-outline" size={14} color={COLORS.muted} />
            <Text style={styles.metaText}>{city}</Text>
          </View>
          <View style={styles.metaItem}>
            <Ionicons name="star" size={14} color={COLORS.primary} />
            <Text style={styles.metaText}>{rating}</Text>
          </View>
        </View>
        <View style={styles.footer}>
          <Text style={styles.price}>{price}</Text>
          <Text style={styles.details}>Details</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.bg,
    borderRadius: RADIUS.lg,
    overflow: 'hidden',
    marginBottom: SPACING.md,
    ...SHADOW,
  },
  image: {
    width: '100%',
    aspectRatio: 1.45,
    backgroundColor: COLORS.primaryLight,
  },
  content: {
    padding: SPACING.md,
    gap: SPACING.sm,
  },
  title: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: '900',
    minHeight: 38,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.sm,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
  },
  metaText: {
    color: COLORS.muted,
    fontSize: 12,
    fontWeight: '700',
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  price: {
    color: COLORS.primary,
    fontSize: 16,
    fontWeight: '900',
  },
  details: {
    color: COLORS.primary,
    fontSize: 13,
    fontWeight: '800',
  },
});
