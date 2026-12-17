import React, { useState, useEffect, useRef } from 'react';
import { View, Text, Modal, ActivityIndicator, Alert, Pressable, StyleSheet } from 'react-native';
import { DecorCard, Rings, SoftOrb, Diamonds } from '../components/Pattern';
import { colors, radius } from '../theme';

const ModalActivityIndicator = () => {
  const [modalVisible, setModalVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const handleButtonPress = () => {
    setLoading(true);
    setModalVisible(true);
    timer.current = setTimeout(() => setLoading(false), 3000);
  };

  const hideModal = () => {
    clearTimeout(timer.current);
    setLoading(false);
    setModalVisible(false);
  };

  const handleBackPress = () => {
    Alert.alert('Thông báo', 'Bạn đã tắt modal bằng nút back của thiết bị', [
      { text: 'OK', onPress: hideModal },
    ]);
  };

  return (
    <View style={styles.container}>
      <DecorCard style={styles.card}>
        <Rings color="rgba(224,165,38,0.28)" count={3} step={36} style={{ top: 20, right: 24 }} />
        <Text style={styles.hint}>Nhấn nút để mở modal. Trong modal, thử nút back của điện thoại.</Text>
        <Pressable style={styles.btn} onPress={handleButtonPress}>
          <Text style={styles.btnText}>Mở Modal</Text>
        </Pressable>
      </DecorCard>

      <Modal animationType="slide" transparent visible={modalVisible} onRequestClose={handleBackPress}>
        <View style={styles.modalView}>
          <View style={styles.dialog}>
            <SoftOrb size={90} color="rgba(224,165,38,0.16)" style={{ top: -30, right: -24 }} />
            <Diamonds style={{ top: 12, left: 14 }} count={4} />
            {loading ? (
              <ActivityIndicator size="large" color={colors.ink} />
            ) : (
              <Text style={styles.dialogText}>Đang chờ...</Text>
            )}
            <Pressable style={styles.btnGold} onPress={hideModal}>
              <Text style={styles.btnGoldText}>Ẩn Modal</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', paddingBottom: 24 },
  card: { paddingVertical: 22, paddingRight: 16 },
  hint: { color: colors.muted, textAlign: 'center', fontSize: 14, paddingLeft: 8, marginBottom: 16 },
  btn: { backgroundColor: colors.ink, borderRadius: radius.md, paddingVertical: 13, alignItems: 'center', marginLeft: 8 },
  btnText: { color: '#fff', fontWeight: '800' },
  modalView: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(15, 27, 61, 0.55)' },
  dialog: {
    backgroundColor: colors.surface, borderRadius: radius.lg, padding: 24, minWidth: 240,
    alignItems: 'center', gap: 16, overflow: 'hidden',
  },
  dialogText: { fontSize: 16, color: colors.ink, fontWeight: '700' },
  btnGold: { backgroundColor: colors.gold, borderRadius: radius.md, paddingVertical: 10, paddingHorizontal: 22 },
  btnGoldText: { color: colors.ink, fontWeight: '800' },
});

export default ModalActivityIndicator;
