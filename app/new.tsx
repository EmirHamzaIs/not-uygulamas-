import { useState } from 'react';
import { View, TextInput, Button, StyleSheet, Alert } from 'react-native';
import { useNoteStore } from '@/store/useNoteStore';
import { useRouter } from 'expo-router';

export default function NewNoteScreen() {
	const [title, setTitle] = useState('');
	const [content, setContent] = useState('');
  
	// Zustand store'dan addNote fonksiyonunu alıyoruz.
	const addNote = useNoteStore((state) => state.addNote);
	// Yönlendirme (navigation) için useRouter hook'unu kullanıyoruz.
	const router = useRouter();

	const handleSave = () => {
		// Başlık boş mu diye kontrol ediyoruz.
		if (!title.trim()) {
			Alert.alert('Hata', 'Başlık boş bırakılamaz.');
			return;
		}
		// Notu store'a ekliyoruz.
		addNote(title, content);
		// Ana sayfaya geri dönüyoruz.
		router.back();
	};

	return (
		<View style={styles.container}>
			<TextInput
				style={styles.input}
				placeholder="Başlık"
				value={title}
				onChangeText={setTitle}
			/>
			<TextInput
				style={[styles.input, styles.contentInput]}
				placeholder="İçerik"
				value={content}
				onChangeText={setContent}
				multiline
			/>
			<Button title="Kaydet" onPress={handleSave} />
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
	input: {
		borderWidth: 1,
		borderColor: '#ddd',
		padding: 10,
		fontSize: 18,
		borderRadius: 6,
		marginBottom: 15,
	},
	contentInput: {
		height: 150,
		textAlignVertical: 'top', // Metnin yukarıdan başlamasını sağlar
	},
});

