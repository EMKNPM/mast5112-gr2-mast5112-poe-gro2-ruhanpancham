import React, { useEffect, useMemo, useState } from 'react';
import {
  Alert,
  FlatList,
  Platform,
  Pressable,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import MenuItemCard from './src/components/MenuItemCard';
import MenuForm from './src/components/MenuForm';
import { EMPTY_FORM, FILTER_OPTIONS, STORAGE_KEY } from './src/constants';
import {
  calculateStatistics,
  formatRand,
  getFilteredItems,
  validateMenuItem,
} from './src/utils/menuUtils';

export default function App() {
  const [menuItems, setMenuItems] = useState([]);
  const [activeTab, setActiveTab] = useState('menu');
  const [searchText, setSearchText] = useState('');
  const [selectedCourse, setSelectedCourse] = useState('All Courses');
  const [formVisible, setFormVisible] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [errorMessage, setErrorMessage] = useState('');
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    loadMenuItems();
  }, []);

  useEffect(() => {
    if (isLoaded) {
      saveMenuItems(menuItems);
    }
  }, [menuItems, isLoaded]);

  const loadMenuItems = async () => {
    try {
      const savedItems = await AsyncStorage.getItem(STORAGE_KEY);
      if (savedItems) {
        setMenuItems(JSON.parse(savedItems));
      }
    } catch (error) {
      Alert.alert('Storage error', 'The saved menu could not be loaded.');
    } finally {
      setIsLoaded(true);
    }
  };

  const saveMenuItems = async (items) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (error) {
      Alert.alert('Storage error', 'Your latest menu changes could not be saved.');
    }
  };

  const filteredItems = useMemo(
    () => getFilteredItems(menuItems, searchText, selectedCourse),
    [menuItems, searchText, selectedCourse]
  );

  const statistics = useMemo(() => calculateStatistics(menuItems), [menuItems]);

  const openAddForm = () => {
    setEditingItem(null);
    setForm(EMPTY_FORM);
    setErrorMessage('');
    setFormVisible(true);
  };

  const openEditForm = (item) => {
    setEditingItem(item);
    setForm({
      dishName: item.name,
      description: item.description,
      course: item.course,
      price: String(item.price),
    });
    setErrorMessage('');
    setFormVisible(true);
  };

  const closeForm = () => {
    setFormVisible(false);
    setEditingItem(null);
    setForm(EMPTY_FORM);
    setErrorMessage('');
  };

  const saveMenuItem = () => {
    const validationError = validateMenuItem(form);

    if (validationError) {
      setErrorMessage(validationError);
      return;
    }

    const dishName = form.dishName.trim();
    const description = form.description.trim();

    if (editingItem) {
      setMenuItems((currentItems) =>
        currentItems.map((item) =>
          item.id === editingItem.id
            ? {
                ...item,
                name: dishName,
                description,
                course: form.course,
                price: Number(form.price),
              }
            : item
        )
      );
      closeForm();
      Alert.alert('Dish updated', `${dishName} was updated successfully.`);
      return;
    }

    const newItem = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      name: dishName,
      description,
      course: form.course,
      price: Number(form.price),
    };

    setMenuItems((currentItems) => [newItem, ...currentItems]);
    closeForm();
    Alert.alert('Dish added', `${dishName} was added to the menu.`);
  };

  const confirmDelete = (item) => {
    Alert.alert(
      'Delete dish?',
      `Remove ${item.name} from the menu?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            setMenuItems((currentItems) =>
              currentItems.filter((menuItem) => menuItem.id !== item.id)
            );
            Alert.alert('Dish deleted', `${item.name} was removed.`);
          },
        },
      ]
    );
  };

  const clearFilters = () => {
    setSearchText('');
    setSelectedCourse('All Courses');
  };

  const renderMenuItem = ({ item }) => (
    <MenuItemCard item={item} onEdit={openEditForm} onDelete={confirmDelete} />
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#18372A" />

      <View style={styles.header}>
        <View>
          <Text style={styles.brandSmall}>CHEF'S</Text>
          <Text style={styles.appTitle}>Menu Manager</Text>
        </View>
        <TouchableOpacity style={styles.addHeaderButton} onPress={openAddForm}>
          <Text style={styles.addHeaderButtonText}>+ Add Dish</Text>
        </TouchableOpacity>
      </View>

      {activeTab === 'menu' ? (
        <View style={styles.content}>
          <View style={styles.searchSection}>
            <View style={styles.searchRow}>
              <TextInput
                style={styles.searchInput}
                value={searchText}
                onChangeText={setSearchText}
                placeholder="Search dishes by name"
                placeholderTextColor="#8A928D"
              />
              {searchText ? (
                <TouchableOpacity style={styles.clearSearch} onPress={() => setSearchText('')}>
                  <Text style={styles.clearSearchText}>Clear</Text>
                </TouchableOpacity>
              ) : null}
            </View>

            <FlatList
              horizontal
              data={FILTER_OPTIONS}
              keyExtractor={(item) => item}
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.filterRow}
              renderItem={({ item }) => {
                const selected = selectedCourse === item;
                return (
                  <Pressable
                    onPress={() => setSelectedCourse(item)}
                    style={[styles.filterButton, selected && styles.filterButtonSelected]}
                  >
                    <Text style={[styles.filterText, selected && styles.filterTextSelected]}>{item}</Text>
                  </Pressable>
                );
              }}
            />

            <View style={styles.resultsRow}>
              <Text style={styles.resultsText}>
                {filteredItems.length} of {menuItems.length} dishes
              </Text>
              {(searchText || selectedCourse !== 'All Courses') ? (
                <TouchableOpacity onPress={clearFilters}>
                  <Text style={styles.clearFiltersText}>Clear Filters</Text>
                </TouchableOpacity>
              ) : null}
            </View>
          </View>

          <FlatList
            data={filteredItems}
            renderItem={renderMenuItem}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
            ListEmptyComponent={
              <View style={styles.emptyState}>
                <Text style={styles.emptyIcon}>🍽️</Text>
                <Text style={styles.emptyTitle}>
                  {menuItems.length === 0 ? 'Your menu is empty' : 'No matching dishes'}
                </Text>
                <Text style={styles.emptyText}>
                  {menuItems.length === 0
                    ? 'Use the Add Dish button to create your first menu item.'
                    : 'Try a different dish name or course filter.'}
                </Text>
              </View>
            }
          />
        </View>
      ) : (
        <View style={styles.content}>
          <View style={styles.statisticsHeader}>
            <Text style={styles.statisticsTitle}>Menu Statistics</Text>
            <Text style={styles.statisticsSubtitle}>A live summary of your complete menu</Text>
          </View>

          <View style={styles.statsGrid}>
            <View style={[styles.statCard, styles.featuredCard]}>
              <Text style={styles.statLabel}>Total Menu Items</Text>
              <Text style={styles.featuredValue}>{statistics.totalItems}</Text>
            </View>

            <View style={styles.statCard}>
              <Text style={styles.statLabel}>Average Price</Text>
              <Text style={styles.statValue}>{formatRand(statistics.averagePrice)}</Text>
            </View>

            <View style={styles.statCard}>
              <Text style={styles.statIcon}>✦</Text>
              <Text style={styles.statLabel}>Starters</Text>
              <Text style={styles.statValue}>{statistics.starters}</Text>
            </View>

            <View style={styles.statCard}>
              <Text style={styles.statIcon}>◆</Text>
              <Text style={styles.statLabel}>Main Courses</Text>
              <Text style={styles.statValue}>{statistics.mains}</Text>
            </View>

            <View style={styles.statCard}>
              <Text style={styles.statIcon}>◈</Text>
              <Text style={styles.statLabel}>Desserts</Text>
              <Text style={styles.statValue}>{statistics.desserts}</Text>
            </View>
          </View>

          {statistics.totalItems === 0 ? (
            <View style={styles.statsEmpty}>
              <Text style={styles.statsEmptyText}>Add dishes to generate menu statistics.</Text>
            </View>
          ) : null}
        </View>
      )}

      <View style={styles.tabBar}>
        <TouchableOpacity
          style={[styles.tabButton, activeTab === 'menu' && styles.tabButtonActive]}
          onPress={() => setActiveTab('menu')}
        >
          <Text style={[styles.tabText, activeTab === 'menu' && styles.tabTextActive]}>Menu</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tabButton, activeTab === 'statistics' && styles.tabButtonActive]}
          onPress={() => setActiveTab('statistics')}
        >
          <Text style={[styles.tabText, activeTab === 'statistics' && styles.tabTextActive]}>Statistics</Text>
        </TouchableOpacity>
      </View>

      <MenuForm
        visible={formVisible}
        form={form}
        setForm={setForm}
        editingItem={editingItem}
        onSave={saveMenuItem}
        onCancel={closeForm}
        errorMessage={errorMessage}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#18372A' },
  header: { backgroundColor: '#18372A', paddingHorizontal: 20, paddingTop: Platform.OS === 'android' ? 18 : 8, paddingBottom: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  brandSmall: { color: '#D7B980', fontSize: 11, fontWeight: '800', letterSpacing: 2 },
  appTitle: { color: '#FFFDF7', fontSize: 24, fontWeight: '800' },
  addHeaderButton: { backgroundColor: '#B08D57', borderRadius: 12, paddingHorizontal: 13, paddingVertical: 11 },
  addHeaderButtonText: { color: '#FFFFFF', fontWeight: '800', fontSize: 13 },
  content: { flex: 1, backgroundColor: '#F5F0E5' },
  searchSection: { backgroundColor: '#FDFBF6', paddingHorizontal: 16, paddingTop: 14, paddingBottom: 8, borderBottomWidth: 1, borderBottomColor: '#E8E1D4' },
  searchRow: { flexDirection: 'row', alignItems: 'center' },
  searchInput: { flex: 1, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#DDD6C8', borderRadius: 12, paddingHorizontal: 13, height: 46, color: '#1A1A1A' },
  clearSearch: { marginLeft: 8, paddingHorizontal: 8, paddingVertical: 10 },
  clearSearchText: { color: '#A23A3A', fontWeight: '700' },
  filterRow: { paddingVertical: 10, gap: 8 },
  filterButton: { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#DDD6C8', borderRadius: 999, paddingHorizontal: 13, paddingVertical: 8 },
  filterButtonSelected: { backgroundColor: '#18372A', borderColor: '#18372A' },
  filterText: { color: '#18372A', fontSize: 12, fontWeight: '700' },
  filterTextSelected: { color: '#FFFFFF' },
  resultsRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingBottom: 4 },
  resultsText: { color: '#667068', fontSize: 12, fontWeight: '600' },
  clearFiltersText: { color: '#9B7437', fontSize: 12, fontWeight: '800' },
  listContent: { padding: 16, paddingBottom: 24 },
  emptyState: { backgroundColor: '#FFFFFF', borderRadius: 18, paddingVertical: 32, paddingHorizontal: 20, alignItems: 'center', borderWidth: 1, borderColor: '#EAE3D6' },
  emptyIcon: { fontSize: 34, marginBottom: 8 },
  emptyTitle: { color: '#18372A', fontSize: 18, fontWeight: '800' },
  emptyText: { color: '#667068', fontSize: 14, lineHeight: 20, textAlign: 'center', marginTop: 6 },
  statisticsHeader: { padding: 20, paddingBottom: 12 },
  statisticsTitle: { color: '#18372A', fontSize: 26, fontWeight: '800' },
  statisticsSubtitle: { color: '#667068', marginTop: 5, fontSize: 14 },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 14 },
  statCard: { width: '46%', marginHorizontal: '2%', marginBottom: 12, backgroundColor: '#FFFFFF', borderRadius: 18, padding: 16, minHeight: 126, justifyContent: 'center', borderWidth: 1, borderColor: '#E8E1D4' },
  featuredCard: { width: '96%', backgroundColor: '#18372A', borderColor: '#18372A' },
  statLabel: { color: '#667068', fontSize: 13, fontWeight: '700', marginBottom: 8 },
  statValue: { color: '#18372A', fontSize: 28, fontWeight: '900' },
  featuredValue: { color: '#FFFFFF', fontSize: 38, fontWeight: '900' },
  statIcon: { color: '#B08D57', fontSize: 16, marginBottom: 5 },
  statsEmpty: { marginHorizontal: 16, backgroundColor: '#FDFBF6', borderRadius: 12, padding: 14 },
  statsEmptyText: { color: '#667068', textAlign: 'center' },
  tabBar: { height: 64, backgroundColor: '#FFFFFF', flexDirection: 'row', borderTopWidth: 1, borderTopColor: '#DDD6C8', paddingHorizontal: 10, paddingTop: 7 },
  tabButton: { flex: 1, borderRadius: 10, alignItems: 'center', justifyContent: 'center', marginHorizontal: 5, marginBottom: 7 },
  tabButtonActive: { backgroundColor: '#18372A' },
  tabText: { color: '#667068', fontSize: 14, fontWeight: '800' },
  tabTextActive: { color: '#FFFFFF' },
});
