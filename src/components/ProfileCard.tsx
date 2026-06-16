import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Dimensions,
} from 'react-native';
import { Image } from 'expo-image';
import { Colors, Typography, BorderRadius, Spacing } from '@/constants/theme';
import { User } from '@/types';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - Spacing.xxl * 2 - Spacing.md) / 2;

interface ProfileCardProps {
  user: User;
  onPress: (user: User) => void;
}

export default function ProfileCard({ user, onPress }: ProfileCardProps) {
  const scaleAnim = React.useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.timing(scaleAnim, {
      toValue: 0.98,
      duration: 150,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.timing(scaleAnim, {
      toValue: 1,
      duration: 250,
      useNativeDriver: true,
    }).start();
  };

  return (
    <Animated.View style={[{ transform: [{ scale: scaleAnim }] }]}>
      <TouchableOpacity
        onPress={() => onPress(user)}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        activeOpacity={0.9}
        style={styles.card}
      >
        <Image
          source={{ uri: user.photos[0] }}
          style={styles.photo}
          contentFit="cover"
          transition={400}
        />
        <View style={styles.overlay} />
        <View style={styles.info}>
          <Text style={styles.name} numberOfLines={1}>
            {user.name}, {user.age}
          </Text>
          {user.distance && (
            <Text style={styles.distance}>{user.distance}</Text>
          )}
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: CARD_WIDTH,
    height: CARD_WIDTH * 1.35,
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
    marginBottom: Spacing.md,
  },
  photo: {
    width: '100%',
    height: '100%',
  },
  overlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '50%',
    backgroundColor: 'transparent',
    // Dark gradient from bottom
    borderBottomLeftRadius: BorderRadius.lg,
    borderBottomRightRadius: BorderRadius.lg,
  },
  info: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: Spacing.md,
    paddingBottom: Spacing.lg,
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
  },
  name: {
    ...Typography.h3,
    color: Colors.text,
    fontWeight: '400',
  },
  distance: {
    ...Typography.caption,
    color: 'rgba(255, 255, 255, 0.5)',
    marginTop: 2,
  },
});
