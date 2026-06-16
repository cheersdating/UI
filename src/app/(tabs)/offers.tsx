import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Animated,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Colors, Typography, Spacing } from '@/constants/theme';
import { incomingOffers } from '@/constants/mockData';
import OfferCard from '@/components/OfferCard';
import { Offer } from '@/types';

export default function OffersScreen() {
  const router = useRouter();
  const [offers, setOffers] = useState(incomingOffers);
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start();
  }, []);

  const handleAccept = (offer: Offer) => {
    setOffers((prev) => prev.filter((o) => o.id !== offer.id));
    router.push({
      pathname: '/match',
      params: {
        userName: offer.from.name,
        userPhoto: offer.from.photos[0],
        userAge: offer.from.age.toString(),
        itemEmoji: offer.item.emoji,
        itemName: offer.item.name,
      },
    });
  };

  const handleDecline = (offer: Offer) => {
    setOffers((prev) => prev.filter((o) => o.id !== offer.id));
  };

  return (
    <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.headerLabel}>
            {offers.length > 0
              ? `${offers.length} PENDING`
              : 'NO OFFERS'}
          </Text>
          <Text style={styles.headerTitle}>Offers</Text>
        </View>

        {offers.map((offer) => (
          <OfferCard
            key={offer.id}
            offer={offer}
            onAccept={handleAccept}
            onDecline={handleDecline}
          />
        ))}

        {offers.length === 0 && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyTitle}>Nothing yet</Text>
            <Text style={styles.emptySubtitle}>
              Check in to a venue and someone might send you a treat.
            </Text>
          </View>
        )}
      </ScrollView>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    paddingTop: Spacing.massive + 16,
    paddingBottom: Spacing.huge,
  },
  header: {
    paddingHorizontal: Spacing.xxl,
    marginBottom: Spacing.xxxl,
  },
  headerLabel: {
    ...Typography.label,
    color: Colors.primary,
    marginBottom: Spacing.sm,
  },
  headerTitle: {
    ...Typography.h1,
    color: Colors.text,
  },
  emptyState: {
    alignItems: 'center',
    paddingTop: Spacing.massive,
    paddingHorizontal: Spacing.huge,
  },
  emptyTitle: {
    ...Typography.h2,
    color: Colors.textSecondary,
    marginBottom: Spacing.sm,
  },
  emptySubtitle: {
    ...Typography.body,
    color: Colors.textTertiary,
    textAlign: 'center',
    lineHeight: 22,
  },
});
