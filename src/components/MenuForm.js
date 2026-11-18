import React from 'react';
import { Modal, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { COURSES, EMPTY_FORM } from '../constants';

export default function MenuForm({ visible, form, setForm, editingItem, onSave, onCancel, errorMessage }) {
  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onCancel}>
      <View style={styles.overlay}>
        <View style={styles.sheet}>
          <Text style={styles.title}>{editingItem ? 'Edit Menu Item' : 'Add Menu Item'}</Text>

          {errorMessage ? <Text style={styles.error}>{errorMessage}</Text> : null}

          <Text style={styles.label}>Dish Name</Text>
          <TextInput
            style={styles.input}
            value={form.dishName}
            onChangeText={(value) => updateField('dishName', value)}
            placeholder="Enter dish name"
            placeholderTextColor="#8D968F"
          />

          <Text style={styles.label}>Description</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            value={form.description}
            onChangeText={(value) => updateField('description', value)}
            placeholder="Describe the dish"
            placeholderTextColor="#8D968F"
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />

          <Text style={styles.label}>Course</Text>
          <View style={styles.courseRow}>
            {COURSES.map((option) => {
              const selected = form.course === option;
              return (
                <Pressable
                  key={option}
                  onPress={() => updateField('course', option)}
                  style={[styles.courseButton, selected && styles.courseButtonSelected]}
                >
                  <Text style={[styles.courseText, selected && styles.courseTextSelected]}>{option}</Text>
                </Pressable>
              );
            })}
          </View>

          <Text style={styles.label}>Price (R)</Text>
          <TextInput
            style={styles.input}
            value={form.price}
            onChangeText={(value) => updateField('price', value)}
            placeholder="e.g. 145.50"
            placeholderTextColor="#8D968F"
            keyboardType="decimal-pad"
          />

          <View style={styles.actions}>
            <Pressable style={[styles.actionButton, styles.cancelButton]} onPress={onCancel}>
              <Text style={styles.cancelText}>Cancel</Text>
            </Pressable>
            <Pressable style={[styles.actionButton, styles.saveButton]} onPress={onSave}>
              <Text style={styles.saveText}>{editingItem ? 'Save Changes' : 'Add Dish'}</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(16,35,27,0.62)', justifyContent: 'flex-end' },
  sheet: { backgroundColor: '#FDFBF6', borderTopLeftRadius: 28, borderTopRightRadius: 28, padding: 20, paddingBottom: 28, maxHeight: '92%' },
  title: { color: '#18372A', fontSize: 23, fontWeight: '800', marginBottom: 10 },
  error: { backgroundColor: '#FBEAEA', color: '#922E2E', borderRadius: 10, borderWidth: 1, borderColor: '#E8B3B3', padding: 10, marginBottom: 6 },
  label: { color: '#273A30', fontSize: 14, fontWeight: '700', marginTop: 12, marginBottom: 7 },
  input: { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#DAD4C7', borderRadius: 12, paddingHorizontal: 12, paddingVertical: 11, color: '#1A1A1A', fontSize: 15 },
  textArea: { minHeight: 82 },
  courseRow: { flexDirection: 'row', gap: 7 },
  courseButton: { flex: 1, alignItems: 'center', borderRadius: 10, borderWidth: 1, borderColor: '#DAD4C7', backgroundColor: '#FFFFFF', paddingVertical: 10 },
  courseButtonSelected: { backgroundColor: '#18372A', borderColor: '#18372A' },
  courseText: { color: '#18372A', fontSize: 12, fontWeight: '700', textAlign: 'center' },
  courseTextSelected: { color: '#FFFFFF' },
  actions: { flexDirection: 'row', gap: 10, marginTop: 18 },
  actionButton: { flex: 1, borderRadius: 12, paddingVertical: 13, alignItems: 'center' },
  cancelButton: { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#CDC5B4' },
  saveButton: { backgroundColor: '#B08D57' },
  cancelText: { color: '#18372A', fontWeight: '800' },
  saveText: { color: '#FFFFFF', fontWeight: '800' },
});
