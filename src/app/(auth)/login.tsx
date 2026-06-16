import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Animated,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Colors, Typography, BorderRadius, Spacing } from '@/constants/theme';
import GradientButton from '@/components/GradientButton';

export default function LoginScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(20)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handleLogin = () => {
    router.replace('/(tabs)/venue');
  };

  const handleCreateAccount = () => {
    router.push('/(auth)/create-profile');
  };

  return (
    <View style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <Animated.View
            style={{
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            }}
          >
            {/* Logo */}
            <View style={styles.logoContainer}>
              <Text style={styles.logoText}>Cheers</Text>
              <View style={styles.taglineContainer}>
                <View style={styles.taglineLine} />
                <Text style={styles.tagline}>CONNECT OVER DRINKS</Text>
                <View style={styles.taglineLine} />
              </View>
            </View>

            {/* Social Login */}
            <TouchableOpacity style={styles.socialBtn} onPress={handleLogin} activeOpacity={0.6}>
              <Ionicons name="logo-apple" size={18} color={Colors.text} />
              <Text style={styles.socialBtnText}>Continue with Apple</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.socialBtn} onPress={handleLogin} activeOpacity={0.6}>
              <Ionicons name="logo-google" size={18} color={Colors.text} />
              <Text style={styles.socialBtnText}>Continue with Google</Text>
            </TouchableOpacity>

            {/* Divider */}
            <View style={styles.divider}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>OR</Text>
              <View style={styles.dividerLine} />
            </View>

            {/* Email */}
            <View style={styles.inputContainer}>
              <TextInput
                style={styles.input}
                placeholder="Email"
                placeholderTextColor={Colors.textTertiary}
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>

            {/* Password */}
            <View style={styles.inputContainer}>
              <TextInput
                style={styles.input}
                placeholder="Password"
                placeholderTextColor={Colors.textTertiary}
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
              />
              <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                <Ionicons
                  name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                  size={16}
                  color={Colors.textTertiary}
                />
              </TouchableOpacity>
            </View>

            {/* Sign In */}
            <GradientButton
              title="SIGN IN"
              onPress={handleLogin}
              style={styles.signInBtn}
            />

            {/* Create Account */}
            <TouchableOpacity
              style={styles.createAccountBtn}
              onPress={handleCreateAccount}
            >
              <Text style={styles.createAccountText}>
                New here?{' '}
                <Text style={styles.createAccountLink}>Create Account</Text>
              </Text>
            </TouchableOpacity>
          </Animated.View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: Spacing.xxxl + 8,
    paddingVertical: Spacing.huge,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: Spacing.massive + 16,
  },
  logoText: {
    fontSize: 44,
    fontWeight: '200',
    color: Colors.text,
    letterSpacing: 6,
  },
  taglineContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: Spacing.lg,
    gap: Spacing.md,
  },
  taglineLine: {
    width: 24,
    height: 1,
    backgroundColor: Colors.textTertiary,
  },
  tagline: {
    ...Typography.label,
    color: Colors.textTertiary,
  },
  socialBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.06)',
    borderRadius: BorderRadius.md,
    paddingVertical: 15,
    marginBottom: Spacing.md,
    gap: Spacing.md,
  },
  socialBtnText: {
    ...Typography.button,
    color: Colors.text,
    fontWeight: '400',
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: Spacing.xxl,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.04)',
  },
  dividerText: {
    ...Typography.label,
    color: Colors.textTertiary,
    marginHorizontal: Spacing.lg,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.06)',
    marginBottom: Spacing.lg,
  },
  input: {
    flex: 1,
    ...Typography.body,
    color: Colors.text,
    paddingVertical: 14,
  },
  signInBtn: {
    marginTop: Spacing.xxl,
  },
  createAccountBtn: {
    alignItems: 'center',
    marginTop: Spacing.xxxl,
  },
  createAccountText: {
    ...Typography.bodySmall,
    color: Colors.textTertiary,
  },
  createAccountLink: {
    color: Colors.primary,
  },
});
