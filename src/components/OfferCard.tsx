import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated } from 'react-native';
import { Image } from 'expo-image';
import { Colors, Typography, BorderRadius, Spacing } from '@/constants/theme';
import GlassCard from './GlassCard';
import { Offer } from '@/types';

interface OfferCardProps {
  offer: Offer;
  onAccept: (offer: Offer) => void;
  onDecline: (offer: Offer) => void;
}

export default function OfferCard({ offer, onAccept, onDecline }: OfferCardProps) {
  const fadeAnim = React.useRef(new Animated.Value(1)).current;

  const handleAccept = () => {
    onAccept(offer);
  };

  const handleDecline = () => {
    Animated.timing(fadeAnim, {
      toValue: 0,
      duration: 300,
      useNativeDriver: true,
    }).start(() => onDecline(offer));
  };

  return (
    <Animated.View style={{ opacity: fadeAnim }}>
      <GlassCard style={styles.card}>
        <View style={styles.content}>
          <View style={styles.senderRow}>
            <Image
              source={{ uri: offer.from.photos[0] }}
              style={styles.avatar}
              contentFit="cover"
              transition={200}
            />
            <View style={styles.senderInfo}>
              <Text style={styles.name}>
                {offer.from.name}, {offer.from.age}
              </Text>
              <Text style={styles.timestamp}>{offer.timestamp}</Text>
            </View>
            <View style={styles.itemBadge}>
              <Text style={styles.itemEmoji}>{offer.item.emoji}</Text>
            </View>
          </View>

          {offer.message && (
            <Text style={styles.message}>{offer.message}</Text>
          )}

          <View style={styles.actions}>
            <TouchableOpacity
              style={styles.declineBtn}
              onPress={handleDecline}
              activeOpacity={0.6}
            >
              <Text style={styles.declineBtnText}>Decline</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.acceptBtn}
              onPress={handleAccept}
              activeOpacity={0.7}
            >
              <Text style={styles.acceptBtnText}>Accept</Text>
            </TouchableOpacity>
          </View>
        </View>
      </GlassCard>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: Spacing.xxl,
    marginBottom: Spacing.md,
  },
  content: {
    padding: Spacing.xl,
  },
  senderRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: BorderRadius.full,
  },
  senderInfo: {
    flex: 1,
    marginLeft: Spacing.md,
  },
  name: {
    ...Typography.h3,
    color: Colors.text,
    fontWeight: '400',
  },
  timestamp: {
    ...Typography.caption,
    color: Colors.textTertiary,
    marginTop: 2,
  },
  itemBadge: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.md,
    backgroundColor: Colors.primaryMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  itemEmoji: {
    fontSize: 20,
  },
  message: {
    ...Typography.bodySmall,
    color: Colors.textSecondary,
    marginTop: Spacing.lg,
    fontStyle: 'italic',
    lineHeight: 20,
  },
  actions: {
    flexDirection: 'row',
    marginTop: Spacing.xl,
    gap: Spacing.md,
  },
  declineBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: BorderRadius.sm,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.06)',
    alignItems: 'center',
  },
  declineBtnText: {
    ...Typography.buttonSmall,
    color: Colors.textTertiary,
  },
  acceptBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: BorderRadius.sm,
    backgroundColor: Colors.primary,
    alignItems: 'center',
  },
  acceptBtnText: {
    ...Typography.buttonSmall,
    color: Colors.textDark,
  },
});
