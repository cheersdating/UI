import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Animated,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Colors, Typography, BorderRadius, Spacing } from '@/constants/theme';
import { drinkOptions } from '@/constants/mockData';
import GradientButton from '@/components/GradientButton';
import DrinkChip from '@/components/DrinkChip';

export default function CreateProfileScreen() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [bio, setBio] = useState('');
  const [selectedDrink, setSelectedDrink] = useState<string | null>(null);
  const [photos, setPhotos] = useState<(string | null)[]>([null, null, null, null]);

  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, []);

  const handleAddPhoto = (index: number) => {
    const newPhotos = [...photos];
    newPhotos[index] = `photo_${index}`;
    setPhotos(newPhotos);
  };

  const handleCreate = () => {
    router.replace('/(tabs)/venue');
  };

  const isValid = name.trim().length > 0 && age.trim().length > 0;

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <Animated.View style={{ opacity: fadeAnim }}>
          {/* Back */}
          <TouchableOpacity
            onPress={() => router.back()}
            style={styles.backBtn}
            activeOpacity={0.6}
          >
            <Ionicons name="arrow-back" size={20} color={Colors.textSecondary} />
          </TouchableOpacity>

          {/* Header */}
          <Text style={styles.title}>Create Profile</Text>
          <Text style={styles.subtitle}>Tell us a little about yourself</Text>

          {/* Photos */}
          <Text style={styles.sectionLabel}>PHOTOS</Text>
          <View style={styles.photoGrid}>
            {photos.map((photo, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.photoSlot,
                  index === 0 && styles.photoSlotMain,
                  photo && styles.photoSlotFilled,
                ]}
                onPress={() => handleAddPhoto(index)}
                activeOpacity={0.6}
              >
                {photo ? (
                  <Ionicons name="checkmark" size={20} color={Colors.primary} />
                ) : (
                  <Ionicons name="add" size={index === 0 ? 24 : 18} color={Colors.textTertiary} />
                )}
              </TouchableOpacity>
            ))}
          </View>

          {/* Name */}
          <Text style={styles.sectionLabel}>NAME</Text>
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder="First name"
              placeholderTextColor={Colors.textTertiary}
              value={name}
              onChangeText={setName}
              autoCapitalize="words"
            />
          </View>

          {/* Age */}
          <Text style={styles.sectionLabel}>AGE</Text>
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder="25"
              placeholderTextColor={Colors.textTertiary}
              value={age}
              onChangeText={setAge}
              keyboardType="number-pad"
              maxLength={2}
            />
          </View>

          {/* Bio */}
          <Text style={styles.sectionLabel}>BIO</Text>
          <View style={[styles.inputContainer, styles.bioContainer]}>
            <TextInput
              style={[styles.input, styles.bioInput]}
              placeholder="A few words about you..."
              placeholderTextColor={Colors.textTertiary}
              value={bio}
              onChangeText={setBio}
              multiline
              maxLength={150}
              textAlignVertical="top"
            />
          </View>

          {/* Favorite Drink */}
          <Text style={styles.sectionLabel}>FAVORITE DRINK</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.drinkScroll}
          >
            {drinkOptions.map((drink) => (
              <DrinkChip
                key={drink}
                label={drink}
                selected={selectedDrink === drink}
                onPress={() => setSelectedDrink(drink)}
              />
            ))}
          </ScrollView>

          {/* CTA */}
          <GradientButton
            title="CONTINUE"
            onPress={handleCreate}
            disabled={!isValid}
            style={styles.ctaButton}
          />
        </Animated.View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    paddingHorizontal: Spacing.xxl,
    paddingTop: Spacing.massive,
    paddingBottom: Spacing.huge,
  },
  backBtn: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.xxxl,
  },
  title: {
    ...Typography.h1,
    color: Colors.text,
  },
  subtitle: {
    ...Typography.body,
    color: Colors.textSecondary,
    marginTop: Spacing.sm,
    marginBottom: Spacing.xxxl,
  },
  sectionLabel: {
    ...Typography.label,
    color: Colors.textTertiary,
    marginBottom: Spacing.md,
    marginTop: Spacing.xxl,
  },
  photoGrid: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  photoSlot: {
    width: 64,
    height: 64,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.06)',
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
  },
  photoSlotMain: {
    width: 80,
    height: 80,
  },
  photoSlotFilled: {
    borderStyle: 'solid',
    borderColor: 'rgba(201, 169, 110, 0.2)',
    backgroundColor: Colors.primaryMuted,
  },
  inputContainer: {
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.06)',
  },
  input: {
    ...Typography.body,
    color: Colors.text,
    paddingVertical: 14,
  },
  bioContainer: {
    borderBottomWidth: 0,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.06)',
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.md,
  },
  bioInput: {
    minHeight: 80,
  },
  drinkScroll: {
    paddingBottom: Spacing.sm,
  },
  ctaButton: {
    marginTop: Spacing.huge,
  },
});
