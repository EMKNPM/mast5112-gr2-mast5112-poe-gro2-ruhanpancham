import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { formatRand } from '../utils/menuUtils';

export default function MenuItemCard({ item, onEdit, onDelete }) {
  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <View style={styles.nameContainer}>
          <Text style={styles.name}>{item.name}</Text>
          <View style={styles.courseBadge}>
            <Text style={styles.courseText}>{item.course}</Text>
          </View>
        </View>
        <Text style={styles.price}>{formatRand(item.price)}</Text>
      </View>

      <Text style={styles.description}>{item.description}</Text>

      <View style={styles.actions}>
        <TouchableOpacity
          style={[styles.button, styles.editButton]}
          onPress={() => onEdit(item)}
          activeOpacity={0.8}
        >
          <Text style={styles.editText}>Edit</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.button, styles.deleteButton]}
          onPress={() => onDelete(item)}
          activeOpacity={0.8}
        >
          <Text style={styles.deleteText}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#EEE8DC',
  },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  nameContainer: { flex: 1, marginRight: 12 },
  name: { color: '#18372A', fontSize: 18, fontWeight: '800', marginBottom: 8 },
  courseBadge: { alignSelf: 'flex-start', backgroundColor: '#EDF3EE', borderRadius: 999, paddingHorizontal: 10, paddingVertical: 5 },
  courseText: { color: '#315744', fontSize: 12, fontWeight: '700' },
  price: { color: '#B08D57', fontSize: 16, fontWeight: '800' },
  description: { color: '#5C665F', fontSize: 14, lineHeight: 20, marginTop: 12 },
  actions: { flexDirection: 'row', gap: 10, marginTop: 14 },
  button: { flex: 1, borderRadius: 10, paddingVertical: 10, alignItems: 'center', borderWidth: 1 },
  editButton: { backgroundColor: '#F7F2E8', borderColor: '#D8CBAF' },
  deleteButton: { backgroundColor: '#FFF7F7', borderColor: '#E7BABA' },
  editText: { color: '#18372A', fontWeight: '800' },
  deleteText: { color: '#A23A3A', fontWeight: '800' },
});
