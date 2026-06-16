import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
  Dimensions,
} from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, BorderRadius, Spacing } from '@/constants/theme';
import { currentUser } from '@/constants/mockData';
import GlassCard from '@/components/GlassCard';

const { width } = Dimensions.get('window');

export default function ProfileScreen() {
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, []);

  return (
    <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.headerRow}>
          <Text style={styles.headerTitle}>Profile</Text>
          <TouchableOpacity style={styles.settingsBtn} activeOpacity={0.6}>
            <Ionicons name="settings-outline" size={20} color={Colors.textTertiary} />
          </TouchableOpacity>
        </View>

        {/* Photo */}
        <View style={styles.photoSection}>
          <Image
            source={{ uri: currentUser.photos[0] }}
            style={styles.mainPhoto}
            contentFit="cover"
            transition={400}
          />
        </View>

        {/* Name */}
        <View style={styles.nameSection}>
          <Text style={styles.name}>
            {currentUser.name}, {currentUser.age}
          </Text>
        </View>

        {/* Divider */}
        <View style={styles.divider} />

        {/* Bio */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>ABOUT</Text>
          <Text style={styles.sectionText}>{currentUser.bio}</Text>
        </View>

        {/* Drink */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>FAVORITE DRINK</Text>
          <Text style={styles.sectionText}>{currentUser.favoriteDrink}</Text>
        </View>

        {/* Divider */}
        <View style={styles.divider} />

        {/* Stats */}
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>12</Text>
            <Text style={styles.statLabel}>Sent</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>8</Text>
            <Text style={styles.statLabel}>Matches</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>5</Text>
            <Text style={styles.statLabel}>Check-ins</Text>
          </View>
        </View>

        {/* Edit Button */}
        <TouchableOpacity style={styles.editBtn} activeOpacity={0.6}>
          <Text style={styles.editBtnText}>EDIT PROFILE</Text>
        </TouchableOpacity>

        {/* Photos */}
        {currentUser.photos.length > 1 && (
          <>
            <View style={styles.divider} />
            <Text style={styles.photosLabel}>PHOTOS</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.photosScroll}
            >
              {currentUser.photos.map((photo, index) => (
                <Image
                  key={index}
                  source={{ uri: photo }}
                  style={styles.additionalPhoto}
                  contentFit="cover"
                  transition={300}
                />
              ))}
            </ScrollView>
          </>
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
    paddingHorizontal: Spacing.xxl,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.xxxl,
  },
  headerTitle: {
    ...Typography.h1,
    color: Colors.text,
  },
  settingsBtn: {
    padding: Spacing.sm,
  },
  // Photo
  photoSection: {
    alignItems: 'center',
  },
  mainPhoto: {
    width: width * 0.4,
    height: width * 0.4,
    borderRadius: BorderRadius.full,
  },
  // Name
  nameSection: {
    alignItems: 'center',
    marginTop: Spacing.xxl,
  },
  name: {
    ...Typography.h1,
    color: Colors.text,
  },
  // Sections
  divider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.04)',
    marginVertical: Spacing.xxl,
  },
  section: {
    marginBottom: Spacing.xl,
  },
  sectionLabel: {
    ...Typography.label,
    color: Colors.textTertiary,
    marginBottom: Spacing.sm,
  },
  sectionText: {
    ...Typography.body,
    color: Colors.textSecondary,
    lineHeight: 22,
  },
  // Stats
  statsRow: {
    flexDirection: 'row',
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statNumber: {
    ...Typography.h1,
    color: Colors.primary,
  },
  statLabel: {
    ...Typography.caption,
    color: Colors.textTertiary,
    marginTop: 4,
  },
  // Edit
  editBtn: {
    marginTop: Spacing.xxxl,
    paddingVertical: 14,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.06)',
    alignItems: 'center',
  },
  editBtnText: {
    ...Typography.label,
    color: Colors.textSecondary,
    letterSpacing: 2,
  },
  // Photos
  photosLabel: {
    ...Typography.label,
    color: Colors.textTertiary,
    marginBottom: Spacing.md,
  },
  photosScroll: {
    gap: Spacing.md,
  },
  additionalPhoto: {
    width: 110,
    height: 140,
    borderRadius: BorderRadius.md,
  },
});
