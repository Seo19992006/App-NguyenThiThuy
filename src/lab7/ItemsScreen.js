import React, { useCallback, useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, Alert, RefreshControl, TouchableOpacity, Platform } from 'react-native';
import { TextInput, Button } from 'react-native-paper';
import { Ionicons } from '@expo/vector-icons';
import { api, errorMessage, notify } from './api';
import { ScreenCanvas, DecorCard, SectionTitle, Rings, Diamonds, Sparkles, CornerFrame } from '../components/Pattern';
import { colors, radius } from '../theme';

export default function ItemsScreen() {
  const [items, setItems] = useState([]);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [refreshing, setRefreshing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState(null);

  const loadItems = useCallback(async () => {
    setRefreshing(true);
    try {
      const res = await api.get('/items');
      setItems(res.data);
    } catch (e) {
      const msg = errorMessage(e, 'Could not load items');
      setNotice({ type: 'err', text: msg });
      notify('Error', msg);
    } finally {
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadItems();
  }, [loadItems]);

  const resetForm = () => {
    setName('');
    setDescription('');
    setEditingId(null);
  };

  const save = async () => {
    const cleanName = name.trim();
    const cleanDesc = description.trim();
    if (!cleanName || !cleanDesc) {
      setNotice({ type: 'err', text: 'Vui lòng nhập đầy đủ Name và Description.' });
      notify('Missing info', 'Please enter both name and description');
      return;
    }
    setSaving(true);
    try {
      if (editingId) {
        await api.put(`/items/${editingId}`, { name: cleanName, description: cleanDesc });
        setNotice({ type: 'ok', text: 'Đã cập nhật item thành công!' });
        notify('Notice', 'Item updated successfully');
      } else {
        await api.post('/items', { name: cleanName, description: cleanDesc });
        setNotice({ type: 'ok', text: 'Đã thêm item mới vào MongoDB!' });
        notify('Notice', 'Item added successfully');
      }
      resetForm();
      loadItems();
    } catch (e) {
      const msg = errorMessage(e, 'Could not save item');
      setNotice({ type: 'err', text: msg });
      notify('Error', msg);
    } finally {
      setSaving(false);
    }
  };

  const startEditing = (item) => {
    setEditingId(item._id);
    setName(item.name);
    setDescription(item.description);
    setNotice(null);
  };

  const performDelete = async (id) => {
    try {
      await api.delete(`/items/${id}`);
      if (id === editingId) resetForm();
      setNotice({ type: 'ok', text: 'Đã xóa item thành công!' });
      notify('Notice', 'Item deleted successfully');
      loadItems();
    } catch (e) {
      const msg = errorMessage(e, 'Could not delete item');
      setNotice({ type: 'err', text: msg });
      notify('Error', msg);
    }
  };

  const confirmDelete = (item) => {
    if (Platform.OS === 'web') {
      if (typeof window === 'undefined' || window.confirm(`Xóa "${item.name}"?`)) {
        performDelete(item._id);
      }
      return;
    }
    Alert.alert('Xác nhận xóa', `Bạn có chắc muốn xóa "${item.name}"?`, [
      { text: 'Hủy', style: 'cancel' },
      { text: 'Xóa', style: 'destructive', onPress: () => performDelete(item._id) },
    ]);
  };

  const header = (
    <View>
      <DecorCard style={styles.formCard}>
        <Rings color="rgba(224,165,38,0.22)" count={3} step={26} style={{ top: 18, right: 16 }} />
        <CornerFrame style={{ top: 12, right: 12 }} />
        <View style={styles.formHead}>
          <View style={[styles.formIcon, editingId && { backgroundColor: colors.infoSoft }]}>
            <Ionicons
              name={editingId ? 'create-outline' : 'add-circle-outline'}
              size={22}
              color={editingId ? colors.info : colors.ink}
            />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.formTitle}>{editingId ? 'Chỉnh sửa Item' : 'Thêm Item mới'}</Text>
            <Text style={styles.formSub}>Lưu trực tiếp vào collection items</Text>
          </View>
          <View style={[styles.modePill, editingId && { backgroundColor: colors.infoSoft }]}>
            <Text style={[styles.modeText, editingId && { color: colors.info }]}>
              {editingId ? 'EDIT' : 'NEW'}
            </Text>
          </View>
        </View>

        {notice && (
          <View style={[styles.banner, notice.type === 'ok' ? styles.bannerOk : styles.bannerErr]}>
            <Ionicons
              name={notice.type === 'ok' ? 'checkmark-circle' : 'alert-circle'}
              size={16}
              color={notice.type === 'ok' ? colors.success : colors.danger}
            />
            <Text style={[styles.bannerText, { color: notice.type === 'ok' ? colors.success : colors.danger }]}>
              {notice.text}
            </Text>
          </View>
        )}

        <TextInput
          mode="outlined"
          label="Name"
          value={name}
          onChangeText={setName}
          style={styles.input}
          outlineColor={colors.line}
          activeOutlineColor={colors.ink}
        />
        <TextInput
          mode="outlined"
          label="Description"
          value={description}
          onChangeText={setDescription}
          style={styles.input}
          outlineColor={colors.line}
          activeOutlineColor={colors.ink}
        />
        <Button
          mode="contained"
          onPress={save}
          loading={saving}
          disabled={saving}
          buttonColor={editingId ? colors.info : colors.ink}
          style={styles.saveBtn}
          labelStyle={styles.saveBtnLabel}
        >
          {editingId ? 'Cập nhật item' : 'Thêm item'}
        </Button>
        {editingId && (
          <Button onPress={resetForm} textColor={colors.muted} style={{ marginTop: 6 }}>
            Hủy chỉnh sửa
          </Button>
        )}
      </DecorCard>

      <View style={styles.listHeaderRow}>
        <SectionTitle style={styles.sectionTitle}>Danh sách Items</SectionTitle>
        <View style={styles.countPill}>
          <Text style={styles.countText}>{items.length} mục</Text>
        </View>
      </View>
    </View>
  );

  return (
    <ScreenCanvas>
      <FlatList
        style={styles.container}
        contentContainerStyle={{ paddingBottom: 36 }}
        data={items}
        keyExtractor={(item) => String(item._id)}
        ListHeaderComponent={header}
        ListEmptyComponent={
          <DecorCard style={styles.emptyCard}>
            <Rings color="rgba(224,165,38,0.2)" count={2} step={32} style={{ top: 44, left: '50%' }} />
            <Sparkles style={{ top: 14, left: 18 }} color={colors.gold} size={12} />
            <Ionicons name="file-tray-outline" size={38} color={colors.muted} />
            <Text style={styles.emptyTitle}>Chưa có item nào</Text>
            <Text style={styles.empty}>Hãy thêm item đầu tiên bằng biểu mẫu phía trên hoặc kéo xuống để tải lại.</Text>
            <Diamonds style={{ position: 'relative', marginTop: 10 }} count={4} color="rgba(15,27,61,0.16)" />
          </DecorCard>
        }
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={loadItems} colors={[colors.ink, colors.gold]} tintColor={colors.ink} />
        }
        renderItem={({ item, index }) => (
          <DecorCard style={styles.card}>
            <View style={styles.itemHead}>
              <View style={styles.indexBadge}>
                <Text style={styles.indexText}>{index + 1}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.itemName}>{item.name}</Text>
                <Text style={styles.itemDesc}>{item.description}</Text>
              </View>
              <View style={styles.idPill}>
                <Text style={styles.idText} numberOfLines={1}>
                  #{String(item._id).slice(-6)}
                </Text>
              </View>
            </View>
            <View style={styles.row}>
              <TouchableOpacity style={styles.editBtn} onPress={() => startEditing(item)} activeOpacity={0.8}>
                <Ionicons name="create-outline" size={16} color={colors.ink} />
                <Text style={styles.editText}>Sửa</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.delBtn} onPress={() => confirmDelete(item)} activeOpacity={0.8}>
                <Ionicons name="trash-outline" size={16} color={colors.danger} />
                <Text style={styles.delText}>Xóa</Text>
              </TouchableOpacity>
            </View>
          </DecorCard>
        )}
      />
    </ScreenCanvas>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'transparent' },
  formCard: { paddingVertical: 16, paddingRight: 16 },
  formHead: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingLeft: 8, marginBottom: 12 },
  formIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: colors.goldSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  formTitle: { fontSize: 18, fontWeight: '800', color: colors.ink },
  formSub: { fontSize: 12, color: colors.muted, marginTop: 1 },
  modePill: {
    backgroundColor: colors.goldSoft,
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 999,
  },
  modeText: { fontSize: 10, fontWeight: '800', color: colors.ink, letterSpacing: 0.8 },
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginLeft: 8,
    marginBottom: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: radius.sm,
  },
  bannerOk: { backgroundColor: colors.successSoft },
  bannerErr: { backgroundColor: colors.dangerSoft },
  bannerText: { fontSize: 12.5, fontWeight: '600', flex: 1 },
  input: { marginBottom: 10, marginLeft: 8, backgroundColor: colors.surface },
  saveBtn: { marginLeft: 8, borderRadius: radius.md, paddingVertical: 3 },
  saveBtnLabel: { fontWeight: '800', fontSize: 14 },
  listHeaderRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingRight: 16 },
  sectionTitle: { flex: 1, marginTop: 18, marginBottom: 4 },
  countPill: {
    marginTop: 14,
    backgroundColor: colors.ink,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  countText: { color: colors.gold, fontSize: 11.5, fontWeight: '800' },
  card: { paddingVertical: 14, paddingRight: 14, marginTop: 12 },
  itemHead: { flexDirection: 'row', alignItems: 'flex-start', gap: 10, paddingLeft: 8 },
  indexBadge: {
    width: 30,
    height: 30,
    borderRadius: 10,
    backgroundColor: colors.goldSoft,
    borderWidth: 1,
    borderColor: colors.goldBorder,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  indexText: { fontWeight: '800', fontSize: 13, color: colors.ink },
  itemName: { fontSize: 16.5, fontWeight: '800', color: colors.ink },
  itemDesc: { fontSize: 14, color: colors.muted, marginTop: 3, lineHeight: 20 },
  idPill: {
    backgroundColor: colors.bg,
    borderRadius: 8,
    paddingHorizontal: 7,
    paddingVertical: 3,
    maxWidth: 74,
  },
  idText: { fontSize: 10.5, fontWeight: '700', color: colors.muted },
  row: { flexDirection: 'row', gap: 10, marginTop: 12, paddingLeft: 8 },
  editBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: colors.goldSoft,
    borderWidth: 1,
    borderColor: colors.goldBorder,
    paddingVertical: 9,
    borderRadius: radius.sm,
  },
  editText: { color: colors.ink, fontWeight: '800', fontSize: 13.5 },
  delBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: colors.dangerSoft,
    borderWidth: 1,
    borderColor: 'rgba(192,57,43,0.22)',
    paddingVertical: 9,
    borderRadius: radius.sm,
  },
  delText: { color: colors.danger, fontWeight: '800', fontSize: 13.5 },
  emptyCard: { paddingVertical: 28, alignItems: 'center', marginTop: 12 },
  emptyTitle: { fontSize: 16, fontWeight: '800', color: colors.ink, marginTop: 10 },
  empty: { textAlign: 'center', color: colors.muted, marginTop: 4, fontSize: 13, paddingHorizontal: 16 },
});
