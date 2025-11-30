import { View, Text, StyleSheet, Button, Alert } from 'react-native';
import { useLocalSearchParams, useRouter, Stack } from 'expo-router';
import { useNoteStore } from '@/store/useNoteStore';
import { useEffect } from 'react';

export default function NoteDetailScreen() {
	// Rota parametrelerinden 'id'yi alıyoruz. `useLocalSearchParams` hook'u bunun için.
	const { id } = useLocalSearchParams();
	const router = useRouter();

	// Zustand store'dan gerekli fonksiyonları ve notu alıyoruz.
	const getNoteById = useNoteStore((state) => state.getNoteById);
	const removeNote = useNoteStore((state) => state.removeNote);
  
	// `id`'nin bir string olduğundan emin oluyoruz, çünkü parametreler farklı tiplerde olabilir.
	const noteId = typeof id === 'string' ? id : '';
	const note = getNoteById(noteId);

	const handleDelete = () => {
		Alert.alert(
			"Notu Sil",
			"Bu notu silmek istediğinizden emin misiniz?",
			[
				{ text: "İptal", style: "cancel" },
				{ 
					text: "Sil", 
					onPress: () => {
						removeNote(noteId);
						router.back(); // Ana sayfaya dön
					},
					style: 'destructive'
				}
			]
		);
	};

	// Eğer not bulunamazsa, kullanıcıyı bilgilendirip ana sayfaya yönlendiriyoruz.
	useEffect(() => {
		if (!note) {
			// Kısa bir gecikme sonrası yönlendirme, anlık geçiş hatalarını önler.
			setTimeout(() => {
				Alert.alert('Hata', 'Not bulunamadı.');
				router.back();
			}, 100);
		}
	}, [note, router]);

	// Not yüklenene kadar veya bulunamadıysa boş bir ekran gösteriyoruz.
	if (!note) {
		return <View />;
	}
  
	return (
		<View style={styles.container}>
			{/* 
				Bu ekrana özel olarak başlığı, notun başlığı olarak ayarlıyoruz.
				Ayrıca silme butonu ekliyoruz.
			*/}
			<Stack.Screen 
				options={{ 
					title: note.title,
					headerRight: () => <Button onPress={handleDelete} title="Sil" color="red" />
				}} 
			/>
			<Text style={styles.title}>{note.title}</Text>
			<Text style={styles.content}>{note.content}</Text>
		</View>
	);
}

// Stil tanımlamaları
const styles = StyleSheet.create({
	container: {
		flex: 1,
		padding: 20,
		backgroundColor: '#fff',
	},
	title: {
		fontSize: 24,
		fontWeight: 'bold',
		marginBottom: 10,
	},
	content: {
		fontSize: 18,
		lineHeight: 24,
	},
});

