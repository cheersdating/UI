import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
  FlatList,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Colors, Typography, BorderRadius, Spacing } from '@/constants/theme';
import { venues, nearbyUsers } from '@/constants/mockData';
import GlassCard from '@/components/GlassCard';
import ProfileCard from '@/components/ProfileCard';
import SendOfferModal from '@/components/SendOfferModal';
import { User, Venue, OfferItem } from '@/types';

const { width } = Dimensions.get('window');

export default function VenueScreen() {
  const router = useRouter();
  const [checkedInVenue, setCheckedInVenue] = useState<Venue | null>(null);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [showOfferModal, setShowOfferModal] = useState(false);

  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start();
  }, []);

  const handleCheckIn = (venue: Venue) => {
    setCheckedInVenue(venue);
  };

  const handleCheckOut = () => {
    setCheckedInVenue(null);
  };

  const handleProfilePress = (user: User) => {
    setSelectedUser(user);
    setShowOfferModal(true);
  };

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

  if (checkedInVenue) {
    return (
      <View style={styles.container}>
        {/* Venue Header */}
        <View style={styles.venueHeader}>
          <View style={styles.venueHeaderTop}>
            <View>
              <Text style={styles.checkedInLabel}>CHECKED IN</Text>
              <Text style={styles.venueName}>{checkedInVenue.name}</Text>
              <Text style={styles.venueAddress}>{checkedInVenue.address}</Text>
            </View>
            <TouchableOpacity
              style={styles.checkOutBtn}
              onPress={handleCheckOut}
              activeOpacity={0.6}
            >
              <Text style={styles.checkOutText}>Leave</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.headerDivider} />

          <View style={styles.statsRow}>
            <Text style={styles.statText}>
              {checkedInVenue.activeUsers} people here
            </Text>
            <View style={styles.statDot} />
            <Text style={styles.statText}>{checkedInVenue.vibe}</Text>
          </View>
        </View>

        {/* People */}
        <View style={styles.peopleHeader}>
          <Text style={styles.sectionTitle}>Nearby</Text>
        </View>

        <FlatList
          data={nearbyUsers}
          renderItem={({ item }) => (
            <ProfileCard user={item} onPress={handleProfilePress} />
          )}
          keyExtractor={(item) => item.id}
          numColumns={2}
          columnWrapperStyle={styles.peopleRow}
          contentContainerStyle={styles.peopleList}
          showsVerticalScrollIndicator={false}
        />

        <SendOfferModal
          visible={showOfferModal}
          user={selectedUser}
          onClose={() => {
            setShowOfferModal(false);
            setSelectedUser(null);
          }}
          onSend={handleSendOffer}
        />
      </View>
    );
  }

  return (
    <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.headerLabel}>TONIGHT</Text>
          <Text style={styles.headerTitle}>Choose a venue</Text>
        </View>

        {venues.map((venue, index) => (
          <VenueCard
            key={venue.id}
            venue={venue}
            onCheckIn={handleCheckIn}
            index={index}
          />
        ))}
      </ScrollView>
    </Animated.View>
  );
}

function VenueCard({
  venue,
  onCheckIn,
  index,
}: {
  venue: Venue;
  onCheckIn: (venue: Venue) => void;
  index: number;
}) {
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 500,
      delay: index * 80,
      useNativeDriver: true,
    }).start();
  }, []);

  return (
    <Animated.View style={{ opacity: fadeAnim }}>
      <TouchableOpacity
        onPress={() => onCheckIn(venue)}
        activeOpacity={0.6}
        style={styles.venueCard}
      >
        <View style={styles.venueCardContent}>
          <View style={styles.venueInfo}>
            <Text style={styles.venueCardName}>{venue.name}</Text>
            <Text style={styles.venueCardAddress}>{venue.address}</Text>
            <View style={styles.venueCardMeta}>
              <Text style={styles.venueVibe}>{venue.vibe}</Text>
              <View style={styles.metaDot} />
              <Text style={styles.venueUsers}>{venue.activeUsers} here</Text>
            </View>
          </View>
          <Ionicons name="chevron-forward" size={18} color={Colors.textTertiary} />
        </View>
        <View style={styles.venueCardDivider} />
      </TouchableOpacity>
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
  // Venue Cards — list style, not boxed
  venueCard: {
    paddingHorizontal: Spacing.xxl,
  },
  venueCardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.xl,
  },
  venueInfo: {
    flex: 1,
  },
  venueCardName: {
    ...Typography.h3,
    color: Colors.text,
    fontWeight: '400',
  },
  venueCardAddress: {
    ...Typography.bodySmall,
    color: Colors.textTertiary,
    marginTop: 2,
  },
  venueCardMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: Spacing.sm,
    gap: Spacing.sm,
  },
  venueVibe: {
    ...Typography.caption,
    color: Colors.textSecondary,
  },
  metaDot: {
    width: 3,
    height: 3,
    borderRadius: 1.5,
    backgroundColor: Colors.textTertiary,
  },
  venueUsers: {
    ...Typography.caption,
    color: Colors.primary,
  },
  venueCardDivider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
  },
  // Checked In
  venueHeader: {
    paddingTop: Spacing.massive + 16,
    paddingHorizontal: Spacing.xxl,
    paddingBottom: Spacing.xl,
  },
  venueHeaderTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  checkedInLabel: {
    ...Typography.label,
    color: Colors.primary,
    marginBottom: Spacing.sm,
  },
  venueName: {
    ...Typography.h1,
    color: Colors.text,
  },
  venueAddress: {
    ...Typography.bodySmall,
    color: Colors.textTertiary,
    marginTop: 2,
  },
  checkOutBtn: {
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.lg,
    borderRadius: BorderRadius.sm,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.06)',
  },
  checkOutText: {
    ...Typography.buttonSmall,
    color: Colors.textSecondary,
  },
  headerDivider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.04)',
    marginTop: Spacing.xl,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: Spacing.lg,
    gap: Spacing.md,
  },
  statText: {
    ...Typography.bodySmall,
    color: Colors.textSecondary,
  },
  statDot: {
    width: 3,
    height: 3,
    borderRadius: 1.5,
    backgroundColor: Colors.textTertiary,
  },
  // People
  peopleHeader: {
    paddingHorizontal: Spacing.xxl,
    paddingBottom: Spacing.lg,
  },
  sectionTitle: {
    ...Typography.h2,
    color: Colors.text,
  },
  peopleRow: {
    paddingHorizontal: Spacing.xxl,
    justifyContent: 'space-between',
  },
  peopleList: {
    paddingBottom: Spacing.huge,
  },
});
