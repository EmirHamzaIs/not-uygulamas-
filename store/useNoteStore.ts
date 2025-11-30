import { create } from 'zustand';
import { v4 as uuidv4 } from 'uuid';

// Notlarımızın yapısını ve store'un state ve action'larını tanımlıyoruz.
interface Note {
	id: string;
	title: string;
	content: string;
}

interface NoteState {
	notes: Note[];
	addNote: (title: string, content: string) => void;
	removeNote: (id: string) => void;
	getNoteById: (id: string) => Note | undefined;
}

// Zustand store'umuzu oluşturuyoruz.
export const useNoteStore = create<NoteState>((set, get) => ({
	notes: [], // Başlangıçta not listemiz boş.

	// Yeni not ekleyen fonksiyon.
	addNote: (title, content) => {
		set((state) => ({
			notes: [...state.notes, { id: uuidv4(), title, content }],
		}));
	},

	// ID'ye göre not silen fonksiyon.
	removeNote: (id) => {
		set((state) => ({
			notes: state.notes.filter((note) => note.id !== id),
		}));
	},

	// ID'ye göre notu bulan ve döndüren fonksiyon.
	getNoteById: (id) => {
		return get().notes.find((note) => note.id === id);
	},
}));

