import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
  Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Typography, BorderRadius, Shadows } from '@/constants/theme';

interface GradientButtonProps {
  title: string;
  onPress: () => void;
  gradient?: readonly string[];
  style?: ViewStyle;
  textStyle?: TextStyle;
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  variant?: 'filled' | 'outline';
}

export default function GradientButton({
  title,
  onPress,
  gradient = Colors.gradientPrimary,
  style,
  textStyle,
  size = 'lg',
  disabled = false,
  variant = 'filled',
}: GradientButtonProps) {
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
      duration: 200,
      useNativeDriver: true,
    }).start();
  };

  const sizeStyles = {
    sm: { paddingVertical: 10, paddingHorizontal: 24, borderRadius: BorderRadius.sm },
    md: { paddingVertical: 14, paddingHorizontal: 32, borderRadius: BorderRadius.md },
    lg: { paddingVertical: 16, paddingHorizontal: 40, borderRadius: BorderRadius.md },
  };

  const textSizes = {
    sm: Typography.buttonSmall,
    md: Typography.button,
    lg: Typography.button,
  };

  if (variant === 'outline') {
    return (
      <Animated.View style={[{ transform: [{ scale: scaleAnim }] }, style]}>
        <TouchableOpacity
          onPress={onPress}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          activeOpacity={0.7}
          disabled={disabled}
          style={[
            styles.outline,
            sizeStyles[size],
            disabled && styles.disabled,
          ]}
        >
          <Text style={[styles.outlineText, textSizes[size], textStyle]}>
            {title}
          </Text>
        </TouchableOpacity>
      </Animated.View>
    );
  }

  return (
    <Animated.View style={[{ transform: [{ scale: scaleAnim }] }, style]}>
      <TouchableOpacity
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        activeOpacity={0.8}
        disabled={disabled}
      >
        <LinearGradient
          colors={gradient as [string, string, ...string[]]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={[
            styles.gradient,
            sizeStyles[size],
            disabled && styles.disabled,
          ]}
        >
          <Text style={[styles.text, textSizes[size], textStyle]}>
            {title}
          </Text>
        </LinearGradient>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  gradient: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    color: Colors.textDark,
    textAlign: 'center',
  },
  outline: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.glassBorder,
    backgroundColor: 'transparent',
  },
  outlineText: {
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  disabled: {
    opacity: 0.4,
  },
});
