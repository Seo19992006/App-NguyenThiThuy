import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { Hero, ScreenCanvas } from '../components/Pattern';
import Segmented from '../components/Segmented';
import CheckboxRadioButton from './CheckboxRadioButton';
import FlatListSectionList from './FlatListSectionList';
import ModalActivityIndicator from './ModalActivityIndicator';

const OPTIONS = ['Bài 1', 'Bài 2', 'Bài 3'];
const SCREENS = [CheckboxRadioButton, FlatListSectionList, ModalActivityIndicator];
const SUBTITLES = ['Checkbox, RadioButton, ImageButton', 'FlatList và SectionList', 'Modal và ActivityIndicator'];

export default function Lab3Screen() {
  const [tab, setTab] = useState(OPTIONS[0]);
  const i = OPTIONS.indexOf(tab);
  const Current = SCREENS[i];
  return (
    <ScreenCanvas>
      <View style={styles.container}>
        <Hero title="Lab 3" subtitle={SUBTITLES[i]} />
        <Segmented options={OPTIONS} value={tab} onChange={setTab} />
        <Current />
      </View>
    </ScreenCanvas>
  );
}
const styles = StyleSheet.create({ container: { flex: 1, backgroundColor: 'transparent' } });
