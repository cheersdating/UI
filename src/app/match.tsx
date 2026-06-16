import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  Dimensions,
} from 'react-native';
import { Image } from 'expo-image';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Colors, Typography, BorderRadius, Spacing } from '@/constants/theme';
import { currentUser } from '@/constants/mockData';
import GradientButton from '@/components/GradientButton';

const { width, height } = Dimensions.get('window');

export default function MatchScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{
    userName: string;
    userPhoto: string;
    userAge: string;
    itemEmoji: string;
    itemName: string;
  }>();

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const photo1X = useRef(new Animated.Value(-60)).current;
  const photo2X = useRef(new Animated.Value(60)).current;
  const textFade = useRef(new Animated.Value(0)).current;
  const buttonFade = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }),
      Animated.parallel([
        Animated.timing(photo1X, {
          toValue: 0,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.timing(photo2X, {
          toValue: 0,
          duration: 500,
          useNativeDriver: true,
        }),
      ]),
      Animated.timing(textFade, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }),
      Animated.timing(buttonFade, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
      {/* Photos */}
      <View style={styles.photosContainer}>
        <Animated.View
          style={[styles.photoWrapper, { transform: [{ translateX: photo1X }] }]}
        >
          <Image
            source={{ uri: currentUser.photos[0] }}
            style={styles.matchPhoto}
            contentFit="cover"
            transition={200}
          />
        </Animated.View>

        <Animated.View
          style={[styles.photoWrapper, styles.photoRight, { transform: [{ translateX: photo2X }] }]}
        >
          <Image
            source={{ uri: params.userPhoto }}
            style={styles.matchPhoto}
            contentFit="cover"
            transition={200}
          />
        </Animated.View>
      </View>

      {/* Text */}
      <Animated.View style={[styles.textContainer, { opacity: textFade }]}>
        <Text style={styles.matchLabel}>MATCH</Text>
        <Text style={styles.matchTitle}>
          You & {params.userName}
        </Text>
        <Text style={styles.matchSubtitle}>
          Connected over {params.itemEmoji} {params.itemName}
        </Text>
      </Animated.View>

      {/* Buttons */}
      <Animated.View style={[styles.buttonsContainer, { opacity: buttonFade }]}>
        <GradientButton
          title="SAY HELLO"
          onPress={() => router.back()}
          style={styles.primaryBtn}
        />
        <GradientButton
          title="KEEP BROWSING"
          onPress={() => router.back()}
          variant="outline"
          style={styles.secondaryBtn}
        />
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing.huge,
  },
  // Photos
  photosContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.huge,
  },
  photoWrapper: {
    width: width * 0.28,
    height: width * 0.28,
    borderRadius: BorderRadius.full,
    overflow: 'hidden',
  },
  photoRight: {
    marginLeft: -Spacing.lg,
  },
  matchPhoto: {
    width: '100%',
    height: '100%',
  },
  // Text
  textContainer: {
    alignItems: 'center',
    marginBottom: Spacing.massive,
  },
  matchLabel: {
    ...Typography.label,
    color: Colors.primary,
    letterSpacing: 4,
    marginBottom: Spacing.md,
  },
  matchTitle: {
    ...Typography.hero,
    color: Colors.text,
    textAlign: 'center',
    marginBottom: Spacing.md,
  },
  matchSubtitle: {
    ...Typography.body,
    color: Colors.textTertiary,
    textAlign: 'center',
  },
  // Buttons
  buttonsContainer: {
    width: '100%',
  },
  primaryBtn: {
    marginBottom: Spacing.md,
  },
  secondaryBtn: {},
});
