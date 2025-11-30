import { useNoteStore } from '@/store/useNoteStore';
import { Ionicons } from '@expo/vector-icons';
import { Link, Stack } from 'expo-router';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function HomeScreen() {
  // Zustand store'dan notlarımızı alıyoruz.
  const notes = useNoteStore((state) => state.notes);

  return (
    <View style={styles.container}>
      {/* 
        Header (başlık çubuğu) ayarlarını bu ekrana özel olarak yapıyoruz.
        Sağ tarafa bir buton eklemek için `headerRight` kullanıyoruz.
      */}
      <Stack.Screen
        options={{
          headerRight: () => (
            <Link href="/new" asChild>
              <TouchableOpacity>
                <Ionicons name="add-circle" size={32} color="#007AFF" />
              </TouchableOpacity>
            </Link>
          ),
        }}
      />

      {/* 
        Notları listelemek için FlatList kullanıyoruz.
        Eğer not yoksa, "Henüz not eklenmedi." mesajı gösterilir.
      */}
      <FlatList
        data={notes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Link href={`/notes/${item.id}`} asChild>
            <TouchableOpacity style={styles.noteItem}>
              <Text style={styles.noteTitle}>{item.title}</Text>
            </TouchableOpacity>
          </Link>
        )}
        ListEmptyComponent={<Text style={styles.emptyText}>Henüz not eklenmedi.</Text>}
        contentContainerStyle={notes.length === 0 ? styles.emptyContainer : null}
      />
    </View>
  );
}

// Ekranın stil tanımlamaları
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  noteItem: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  noteTitle: {
    fontSize: 18,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#888',
  },
});
