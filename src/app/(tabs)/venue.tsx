import React, { useState, useRef, useCallback, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  PanResponder,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Colors, Typography, BorderRadius, Spacing } from '@/constants/theme';
import { nearbyUsers } from '@/constants/mockData';
import SendOfferModal from '@/components/SendOfferModal';
import { User, OfferItem } from '@/types';

const { width, height } = Dimensions.get('window');
const SWIPE_THRESHOLD = width * 0.2;
const CARD_WIDTH = width - Spacing.xxl * 2;
const CARD_HEIGHT = height * 0.62;

export default function VenueScreen() {
  const router = useRouter();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [showOfferModal, setShowOfferModal] = useState(false);

  const position = useRef(new Animated.ValueXY()).current;

  // Use refs for callbacks so PanResponder always has fresh values
  const currentIndexRef = useRef(currentIndex);
  currentIndexRef.current = currentIndex;

  const swipeRight = useCallback(() => {
    const user = nearbyUsers[currentIndexRef.current];
    Animated.timing(position, {
      toValue: { x: width + 100, y: 0 },
      duration: 300,
      useNativeDriver: true,
    }).start(() => {
      setSelectedUser(user);
      setShowOfferModal(true);
      position.setValue({ x: 0, y: 0 });
      setCurrentIndex((prev) => prev + 1);
    });
  }, [position]);

  const swipeLeft = useCallback(() => {
    Animated.timing(position, {
      toValue: { x: -width - 100, y: 0 },
      duration: 300,
      useNativeDriver: true,
    }).start(() => {
      position.setValue({ x: 0, y: 0 });
      setCurrentIndex((prev) => prev + 1);
    });
  }, [position]);

  // Store swipe functions in refs for stable PanResponder
  const swipeRightRef = useRef(swipeRight);
  swipeRightRef.current = swipeRight;
  const swipeLeftRef = useRef(swipeLeft);
  swipeLeftRef.current = swipeLeft;

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, gs) =>
        Math.abs(gs.dx) > 5 || Math.abs(gs.dy) > 5,
      onPanResponderGrant: () => {
        // Reset any ongoing animation
      },
      onPanResponderMove: (_, gestureState) => {
        position.setValue({ x: gestureState.dx, y: gestureState.dy * 0.15 });
      },
      onPanResponderRelease: (_, gestureState) => {
        if (gestureState.dx > SWIPE_THRESHOLD) {
          swipeRightRef.current();
        } else if (gestureState.dx < -SWIPE_THRESHOLD) {
          swipeLeftRef.current();
        } else {
          Animated.spring(position, {
            toValue: { x: 0, y: 0 },
            friction: 6,
            tension: 40,
            useNativeDriver: true,
          }).start();
        }
      },
    })
  ).current;

  const rotateAnim = position.x.interpolate({
    inputRange: [-width, 0, width],
    outputRange: ['-6deg', '0deg', '6deg'],
    extrapolate: 'clamp',
  });
  const likeOpacity = position.x.interpolate({
    inputRange: [0, SWIPE_THRESHOLD],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  });
  const passOpacity = position.x.interpolate({
    inputRange: [-SWIPE_THRESHOLD, 0],
    outputRange: [1, 0],
    extrapolate: 'clamp',
  });
  const nextCardScale = position.x.interpolate({
    inputRange: [-width, 0, width],
    outputRange: [1, 0.94, 1],
    extrapolate: 'clamp',
  });
  const nextCardOpacity = position.x.interpolate({
    inputRange: [-width, 0, width],
    outputRange: [1, 0.5, 1],
    extrapolate: 'clamp',
  });

  const handleSendOffer = (user: User, item: OfferItem, message: string) => {
    setShowOfferModal(false);
    setSelectedUser(null);
    router.push({
      pathname: '/match',
      params: {
        userName: user.name,
        userPhoto: user.photos[0],
        userAge: user.age.toString(),
        itemEmoji: item.emoji,
        itemName: item.name,
      },
    });
  };

  const handleCloseModal = () => {
    setShowOfferModal(false);
    setSelectedUser(null);
  };

  if (currentIndex >= nearbyUsers.length) {
    return (
      <View style={[styles.container, styles.emptyContainer]}>
        <Text style={styles.emptyTitle}>That's everyone</Text>
        <Text style={styles.emptySubtitle}>
          Check back later for new people nearby
        </Text>
      </View>
    );
  }

  const currentUser = nearbyUsers[currentIndex];
  const nextUser = currentIndex + 1 < nearbyUsers.length
    ? nearbyUsers[currentIndex + 1]
    : null;

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerLabel}>DISCOVER</Text>
        <Text style={styles.headerTitle}>People nearby</Text>
      </View>

      {/* Card Stack */}
      <View style={styles.cardStack}>
        {/* Next card (behind) */}
        {nextUser && (
          <Animated.View
            style={[
              styles.cardContainer,
              styles.nextCard,
              {
                transform: [{ scale: nextCardScale }],
                opacity: nextCardOpacity,
              },
            ]}
          >
            <Image
              source={{ uri: nextUser.photos[0] }}
              style={styles.cardImage}
              contentFit="cover"
            />
            <View style={styles.cardGradient} />
          </Animated.View>
        )}

        {/* Current card (swipeable) */}
        <Animated.View
          key={`card-${currentIndex}`}
          style={[
            styles.cardContainer,
            {
              transform: [
                { translateX: position.x },
                { translateY: position.y },
                { rotate: rotateAnim },
              ],
            },
          ]}
          {...panResponder.panHandlers}
        >
          <Image
            source={{ uri: currentUser.photos[0] }}
            style={styles.cardImage}
            contentFit="cover"
            transition={200}
          />

          <View style={styles.cardGradient} />

          {/* LIKE indicator */}
          <Animated.View
            style={[
              styles.indicator,
              styles.likeIndicator,
              { opacity: likeOpacity },
            ]}
          >
            <Text style={styles.likeText}>LIKE</Text>
          </Animated.View>

          {/* PASS indicator */}
          <Animated.View
            style={[
              styles.indicator,
              styles.passIndicator,
              { opacity: passOpacity },
            ]}
          >
            <Text style={styles.passText}>PASS</Text>
          </Animated.View>

          {/* Info overlay */}
          <View style={styles.cardInfo}>
            <Text style={styles.cardName}>
              {currentUser.name}, {currentUser.age}
            </Text>
            <Text style={styles.cardBio} numberOfLines={2}>
              {currentUser.bio}
            </Text>
            {currentUser.distance && (
              <Text style={styles.cardDistance}>
                {currentUser.distance}
              </Text>
            )}
          </View>
        </Animated.View>
      </View>

      {/* Action Buttons */}
      <View style={styles.actionsRow}>
        <TouchableOpacity
          style={styles.actionBtn}
          onPress={swipeLeft}
          activeOpacity={0.7}
        >
          <Ionicons name="close" size={28} color={Colors.textSecondary} />
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.actionBtn, styles.likeBtn]}
          onPress={swipeRight}
          activeOpacity={0.7}
        >
          <Ionicons name="heart" size={26} color={Colors.primary} />
        </TouchableOpacity>
      </View>

      <SendOfferModal
        visible={showOfferModal}
        user={selectedUser}
        onClose={handleCloseModal}
        onSend={handleSendOffer}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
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
  },
  header: {
    paddingTop: Spacing.massive + 16,
    paddingHorizontal: Spacing.xxl,
    paddingBottom: Spacing.lg,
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
  // Card stack
  cardStack: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardContainer: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    borderRadius: BorderRadius.xl,
    overflow: 'hidden',
    position: 'absolute',
  },
  nextCard: {
    zIndex: -1,
  },
  cardImage: {
    width: '100%',
    height: '100%',
  },
  cardGradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '50%',
    backgroundColor: 'rgba(0, 0, 0, 0.55)',
  },
  // Indicators
  indicator: {
    position: 'absolute',
    top: Spacing.xxxl,
    paddingVertical: Spacing.sm + 2,
    paddingHorizontal: Spacing.xxl,
    borderRadius: BorderRadius.sm,
    borderWidth: 2,
  },
  likeIndicator: {
    right: Spacing.xxl,
    borderColor: Colors.primary,
  },
  passIndicator: {
    left: Spacing.xxl,
    borderColor: 'rgba(255, 255, 255, 0.25)',
  },
  likeText: {
    fontSize: 20,
    fontWeight: '600',
    letterSpacing: 3,
    color: Colors.primary,
  },
  passText: {
    fontSize: 20,
    fontWeight: '600',
    letterSpacing: 3,
    color: 'rgba(255, 255, 255, 0.4)',
  },
  // Card info
  cardInfo: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: Spacing.xxl,
  },
  cardName: {
    ...Typography.h1,
    color: Colors.text,
  },
  cardBio: {
    ...Typography.body,
    color: 'rgba(255, 255, 255, 0.7)',
    marginTop: Spacing.sm,
  },
  cardDistance: {
    ...Typography.caption,
    color: 'rgba(255, 255, 255, 0.35)',
    marginTop: Spacing.sm,
  },
  // Action buttons
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: Spacing.xxl,
    gap: Spacing.xxxl,
  },
  actionBtn: {
    width: 60,
    height: 60,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  likeBtn: {
    borderColor: 'rgba(201, 169, 110, 0.3)',
    backgroundColor: Colors.primaryMuted,
  },
});
