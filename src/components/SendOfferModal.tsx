import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Modal,
  Pressable,
  ScrollView,
  Dimensions,
} from 'react-native';
import { Image } from 'expo-image';
import { Colors, Typography, BorderRadius, Spacing } from '@/constants/theme';
import { offerItems, restaurants } from '@/constants/mockData';
import GradientButton from './GradientButton';
import { User, OfferItem, Restaurant } from '@/types';

const { height } = Dimensions.get('window');

interface SendOfferModalProps {
  visible: boolean;
  user: User | null;
  onClose: () => void;
  onSend: (user: User, item: OfferItem, message: string) => void;
}

export default function SendOfferModal({
  visible,
  user,
  onClose,
  onSend,
}: SendOfferModalProps) {
  const [selectedItem, setSelectedItem] = useState<OfferItem | null>(null);
  const [selectedRestaurant, setSelectedRestaurant] = useState<Restaurant | null>(null);
  const [message, setMessage] = useState('');

  if (!user) return null;

  const handleSend = () => {
    if (selectedItem) {
      const fullMessage = [
        message,
        selectedRestaurant ? `Let's meet at ${selectedRestaurant.name}` : '',
      ].filter(Boolean).join(' · ');
      onSend(user, selectedItem, fullMessage);
      resetState();
    }
  };

  const handleClose = () => {
    resetState();
    onClose();
  };

  const resetState = () => {
    setSelectedItem(null);
    setSelectedRestaurant(null);
    setMessage('');
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      onRequestClose={handleClose}
    >
      <Pressable style={styles.backdrop} onPress={handleClose}>
        <Pressable style={styles.sheet} onPress={(e) => e.stopPropagation()}>
          <View style={styles.handle} />

          <ScrollView showsVerticalScrollIndicator={false}>
            {/* Header */}
            <View style={styles.header}>
              <Image
                source={{ uri: user.photos[0] }}
                style={styles.avatar}
                contentFit="cover"
              />
              <View style={styles.headerInfo}>
                <Text style={styles.headerLabel}>YOU LIKED</Text>
                <Text style={styles.userName}>{user.name}, {user.age}</Text>
              </View>
            </View>

            {/* Note */}
            <Text style={styles.sectionLabel}>YOUR NOTE</Text>
            <TextInput
              style={styles.messageInput}
              placeholder="Say something..."
              placeholderTextColor={Colors.textTertiary}
              value={message}
              onChangeText={setMessage}
              multiline
              maxLength={120}
            />

            {/* Drink */}
            <Text style={styles.sectionLabel}>SEND A DRINK</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.itemsRow}
            >
              {offerItems.map((item) => (
                <TouchableOpacity
                  key={item.id}
                  style={[
                    styles.itemCard,
                    selectedItem?.id === item.id && styles.itemCardActive,
                  ]}
                  onPress={() => setSelectedItem(item)}
                  activeOpacity={0.6}
                >
                  <Text style={styles.itemEmoji}>{item.emoji}</Text>
                  <Text style={[
                    styles.itemName,
                    selectedItem?.id === item.id && styles.itemNameActive,
                  ]}>{item.name}</Text>
                  <Text style={[
                    styles.itemPrice,
                    selectedItem?.id === item.id && styles.itemPriceActive,
                  ]}>{item.price}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            {/* Restaurant */}
            <Text style={styles.sectionLabel}>SUGGEST A PLACE</Text>
            <View style={styles.restaurantList}>
              {restaurants.map((r) => (
                <TouchableOpacity
                  key={r.id}
                  style={[
                    styles.restaurantRow,
                    selectedRestaurant?.id === r.id && styles.restaurantRowActive,
                  ]}
                  onPress={() =>
                    setSelectedRestaurant(
                      selectedRestaurant?.id === r.id ? null : r
                    )
                  }
                  activeOpacity={0.6}
                >
                  <View style={styles.restaurantInfo}>
                    <Text style={[
                      styles.restaurantName,
                      selectedRestaurant?.id === r.id && styles.restaurantNameActive,
                    ]}>{r.name}</Text>
                    <Text style={styles.restaurantDetail}>
                      {r.cuisine} · {r.priceLevel}
                    </Text>
                  </View>
                  <Text style={styles.restaurantRating}>★ {r.rating}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>

          {/* Send */}
          <GradientButton
            title={selectedItem
              ? `SEND ${selectedItem.name.toUpperCase()}${selectedRestaurant ? ` AT ${selectedRestaurant.name.toUpperCase()}` : ''}`
              : 'PICK A DRINK'}
            onPress={handleSend}
            disabled={!selectedItem}
            style={styles.sendBtn}
          />
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: Colors.surface,
    borderTopLeftRadius: BorderRadius.xxl,
    borderTopRightRadius: BorderRadius.xxl,
    paddingHorizontal: Spacing.xxl,
    paddingBottom: Spacing.huge,
    maxHeight: height * 0.85,
    borderTopWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.04)',
  },
  handle: {
    width: 36,
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    alignSelf: 'center',
    marginTop: Spacing.md,
    marginBottom: Spacing.xxl,
  },
  // Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.lg,
    marginBottom: Spacing.xxl,
  },
  headerInfo: {
    flex: 1,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: BorderRadius.full,
  },
  headerLabel: {
    ...Typography.label,
    color: Colors.primary,
  },
  userName: {
    ...Typography.h2,
    color: Colors.text,
    marginTop: 2,
  },
  // Sections
  sectionLabel: {
    ...Typography.label,
    color: Colors.textTertiary,
    marginBottom: Spacing.md,
    marginTop: Spacing.lg,
  },
  // Note
  messageInput: {
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.06)',
    paddingVertical: Spacing.md,
    color: Colors.text,
    ...Typography.body,
    minHeight: 44,
  },
  // Drinks
  itemsRow: {
    paddingBottom: Spacing.sm,
  },
  itemCard: {
    alignItems: 'center',
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    marginRight: Spacing.sm,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.04)',
    minWidth: 80,
  },
  itemCardActive: {
    backgroundColor: Colors.primaryMuted,
    borderColor: 'rgba(201, 169, 110, 0.25)',
  },
  itemEmoji: {
    fontSize: 26,
    marginBottom: Spacing.xs,
  },
  itemName: {
    ...Typography.caption,
    color: Colors.textSecondary,
    fontSize: 12,
  },
  itemNameActive: {
    color: Colors.text,
  },
  itemPrice: {
    ...Typography.caption,
    color: Colors.textTertiary,
    fontSize: 10,
    marginTop: 2,
  },
  itemPriceActive: {
    color: Colors.primary,
  },
  // Restaurants
  restaurantList: {
    marginBottom: Spacing.xl,
  },
  restaurantRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.md,
    borderRadius: BorderRadius.sm,
    marginBottom: 2,
  },
  restaurantRowActive: {
    backgroundColor: Colors.primaryMuted,
  },
  restaurantInfo: {
    flex: 1,
  },
  restaurantName: {
    ...Typography.body,
    color: Colors.textSecondary,
  },
  restaurantNameActive: {
    color: Colors.primary,
  },
  restaurantDetail: {
    ...Typography.caption,
    color: Colors.textTertiary,
    marginTop: 1,
  },
  restaurantRating: {
    ...Typography.bodySmall,
    color: Colors.primary,
  },
  // Send
  sendBtn: {
    marginTop: Spacing.md,
  },
});
