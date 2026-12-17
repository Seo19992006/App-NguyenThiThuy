import React, { useState } from 'react';
import { ScrollView, View, Text, Image, TouchableOpacity, Alert, StyleSheet } from 'react-native';
import { Checkbox, RadioButton } from 'react-native-paper';
import { DecorCard, SectionTitle, Rings, Diamonds } from '../components/Pattern';
import { colors, radius } from '../theme';

const CheckboxRadioButton = () => {
  const [checked, setChecked] = useState(false);
  const [selectedValue, setSelectedValue] = useState('option1');

  const handleImagePress = () => Alert.alert('Thông báo', 'Bạn đã nhấn vào hình ảnh!');

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <SectionTitle style={styles.section}>Checkbox và RadioButton</SectionTitle>

      <DecorCard style={styles.card}>
        <TouchableOpacity style={styles.row} onPress={() => setChecked(!checked)}>
          <Checkbox
            status={checked ? 'checked' : 'unchecked'}
            onPress={() => setChecked(!checked)}
            color={colors.ink}
          />
          <Text style={styles.label}>Chọn tùy chọn này</Text>
        </TouchableOpacity>
        <Text style={styles.state}>Trạng thái: {checked ? 'đã chọn' : 'chưa chọn'}</Text>
      </DecorCard>

      <DecorCard style={styles.card}>
        {['option1', 'option2'].map((opt, i) => (
          <TouchableOpacity key={opt} style={styles.row} onPress={() => setSelectedValue(opt)}>
            <RadioButton
              value={opt}
              status={selectedValue === opt ? 'checked' : 'unchecked'}
              onPress={() => setSelectedValue(opt)}
              color={colors.ink}
            />
            <Text style={styles.label}>Tùy chọn {i + 1}</Text>
          </TouchableOpacity>
        ))}
      </DecorCard>

      <SectionTitle style={styles.section}>ImageButton và ImageView</SectionTitle>
      <View style={styles.imageStage}>
        <Rings color="rgba(224,165,38,0.35)" count={3} step={52} style={{ top: 96, left: 96 }} />
        <TouchableOpacity onPress={handleImagePress} activeOpacity={0.8} style={styles.imageWrap}>
          <Image source={{ uri: 'https://picsum.photos/400/400' }} style={styles.image} />
        </TouchableOpacity>
      </View>
      <Diamonds style={{ position: 'relative', alignSelf: 'center' }} count={5} color="rgba(15,27,61,0.18)" />
      <Text style={styles.stateCenter}>Nhấn vào hình để hiện thông báo</Text>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { paddingBottom: 24, gap: 4 },
  section: { marginTop: 10 },
  card: { marginTop: 8, paddingVertical: 8 },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 4, paddingLeft: 6 },
  label: { marginLeft: 8, fontSize: 15, color: colors.ink },
  state: { fontSize: 12, color: colors.muted, marginLeft: 18, marginBottom: 8 },
  stateCenter: { fontSize: 12, color: colors.muted, textAlign: 'center', marginTop: 8 },
  imageStage: { alignSelf: 'center', width: 192, height: 192, marginTop: 8, alignItems: 'center', justifyContent: 'center' },
  imageWrap: { borderRadius: radius.lg, overflow: 'hidden', borderWidth: 3, borderColor: colors.gold },
  image: { width: 180, height: 180, backgroundColor: colors.line },
});

export default CheckboxRadioButton;
