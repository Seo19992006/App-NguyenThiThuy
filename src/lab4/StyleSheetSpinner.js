import React, { useState, useRef, useEffect } from 'react';
import { View, Text, TouchableOpacity, ActivityIndicator, FlatList, StyleSheet } from 'react-native';
import Autocomplete from 'react-native-autocomplete-input';
import { SectionTitle, SoftOrb, Diamonds } from '../components/Pattern';
import { colors, radius, shadow } from '../theme';

const fruits = ['Apple', 'Banana', 'Orange', 'Mango', 'Pineapple', 'Grapes', 'Strawberry', 'Blueberry'];

const StyleSheetSpinner = () => {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);

  const filteredFruits = query ? fruits.filter((f) => f.toLowerCase().includes(query.toLowerCase())) : fruits;
  const exact = filteredFruits.length === 1 && filteredFruits[0].toLowerCase() === query.toLowerCase();

  const handleSearch = (text) => {
    setLoading(true);
    setQuery(text);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setLoading(false), 500);
  };

  return (
    <View style={styles.container}>
      <SectionTitle style={{ marginHorizontal: 0, marginTop: 4 }}>Fruit Selector</SectionTitle>
      <View style={styles.acWrap}>
        <Autocomplete
          data={query && !exact ? filteredFruits : []}
          value={query}
          onChangeText={handleSearch}
          placeholder="Type a fruit..."
          containerStyle={styles.acContainer}
          inputContainerStyle={styles.acInput}
          listContainerStyle={styles.acList}
          flatListProps={{
            keyExtractor: (item) => item,
            renderItem: ({ item }) => (
              <TouchableOpacity onPress={() => handleSearch(item)}>
                <Text style={styles.item}>{item}</Text>
              </TouchableOpacity>
            ),
          }}
        />
      </View>

      {loading ? (
        <ActivityIndicator size="large" color={colors.ink} style={styles.spinner} />
      ) : (
        <FlatList
          data={filteredFruits}
          keyExtractor={(item) => item}
          numColumns={2}
          ListEmptyComponent={<Text style={styles.empty}>Không tìm thấy trái cây nào</Text>}
          renderItem={({ item }) => (
            <View style={styles.gridItem}>
              <SoftOrb size={54} color="rgba(224,165,38,0.28)" style={{ top: -16, right: -16 }} />
              <Diamonds style={{ top: 8, left: 8 }} count={2} color="rgba(15,27,61,0.12)" />
              <Text style={styles.gridText}>{item}</Text>
            </View>
          )}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: 'transparent' },
  acWrap: { height: 52, zIndex: 10, marginTop: 10 },
  acContainer: { position: 'absolute', left: 0, right: 0, top: 0, zIndex: 10 },
  acInput: { backgroundColor: colors.surface, borderRadius: radius.md, borderColor: colors.line, paddingHorizontal: 8 },
  acList: { backgroundColor: colors.surface, borderRadius: radius.md, borderColor: colors.line, ...shadow },
  item: { padding: 12, fontSize: 16, color: colors.ink },
  spinner: { marginTop: 24 },
  empty: { textAlign: 'center', color: colors.muted, marginTop: 24 },
  gridItem: {
    flex: 1, margin: 6, padding: 22, backgroundColor: colors.goldSoft, borderRadius: radius.md,
    alignItems: 'center', overflow: 'hidden',
  },
  gridText: { fontSize: 16, fontWeight: '700', color: colors.ink },
});

export default StyleSheetSpinner;
