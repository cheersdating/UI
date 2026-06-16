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
import { offerItems } from '@/constants/mockData';
import GradientButton from './GradientButton';
import { User, OfferItem } from '@/types';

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
  const [message, setMessage] = useState('');

  if (!user) return null;

  const handleSend = () => {
    if (selectedItem) {
      onSend(user, selectedItem, message);
      setSelectedItem(null);
      setMessage('');
    }
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      onRequestClose={onClose}
    >
      <Pressable style={styles.backdrop} onPress={onClose}>
        <Pressable style={styles.sheet} onPress={(e) => e.stopPropagation()}>
          <View style={styles.handle} />

          {/* Header */}
          <View style={styles.header}>
            <Image
              source={{ uri: user.photos[0] }}
              style={styles.avatar}
              contentFit="cover"
            />
            <View>
              <Text style={styles.label}>SEND A TREAT TO</Text>
              <Text style={styles.userName}>{user.name}, {user.age}</Text>
            </View>
          </View>

          <View style={styles.divider} />

          {/* Item Grid */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.itemsScroll}
          >
            {offerItems.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={[
                  styles.itemCard,
                  selectedItem?.id === item.id && styles.itemCardSelected,
                ]}
                onPress={() => setSelectedItem(item)}
                activeOpacity={0.6}
              >
                <Text style={styles.itemEmoji}>{item.emoji}</Text>
                <Text style={[
                  styles.itemName,
                  selectedItem?.id === item.id && styles.itemNameSelected,
                ]}>{item.name}</Text>
                <Text style={[
                  styles.itemPrice,
                  selectedItem?.id === item.id && styles.itemPriceSelected,
                ]}>{item.price}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Message */}
          <TextInput
            style={styles.messageInput}
            placeholder="Add a note..."
            placeholderTextColor={Colors.textTertiary}
            value={message}
            onChangeText={setMessage}
            multiline
            maxLength={100}
          />

          {/* Send Button */}
          <GradientButton
            title={selectedItem ? `Send ${selectedItem.name}` : 'Select an item'}
            onPress={handleSend}
            disabled={!selectedItem}
            style={styles.sendButton}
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
    maxHeight: height * 0.7,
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.lg,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: BorderRadius.full,
  },
  label: {
    ...Typography.label,
    color: Colors.textTertiary,
  },
  userName: {
    ...Typography.h2,
    color: Colors.text,
    marginTop: 2,
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.04)',
    marginVertical: Spacing.xxl,
  },
  itemsScroll: {
    paddingBottom: Spacing.xxl,
  },
  itemCard: {
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.02)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.04)',
    borderRadius: BorderRadius.md,
    paddingVertical: Spacing.lg,
    paddingHorizontal: Spacing.xl,
    marginRight: Spacing.sm,
    minWidth: 88,
  },
  itemCardSelected: {
    backgroundColor: Colors.primaryMuted,
    borderColor: 'rgba(201, 169, 110, 0.25)',
  },
  itemEmoji: {
    fontSize: 28,
    marginBottom: Spacing.sm,
  },
  itemName: {
    ...Typography.bodySmall,
    color: Colors.textSecondary,
  },
  itemNameSelected: {
    color: Colors.text,
  },
  itemPrice: {
    ...Typography.caption,
    color: Colors.textTertiary,
    marginTop: 2,
  },
  itemPriceSelected: {
    color: Colors.primary,
  },
  messageInput: {
    backgroundColor: 'rgba(255, 255, 255, 0.02)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.04)',
    borderRadius: BorderRadius.md,
    padding: Spacing.lg,
    color: Colors.text,
    ...Typography.body,
    minHeight: 52,
    marginBottom: Spacing.xxl,
    textAlignVertical: 'top',
  },
  sendButton: {
    marginBottom: Spacing.md,
  },
});
