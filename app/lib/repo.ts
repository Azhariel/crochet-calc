import AsyncStorage from '@react-native-async-storage/async-storage';

export type Quote = {
	id: string;
	createdAt: string; // ISO
	nome: string;
	params: Record<string, unknown>;
	result: {
		preco: number;
		[k: string]: unknown;
	};
};

const KEY = 'crochetcalc-history-v1';

export async function listQuotes(): Promise<Quote[]> {
	const raw = await AsyncStorage.getItem(KEY);
	return raw ? (JSON.parse(raw) as Quote[]) : [];
}

export async function addQuote(q: Omit<Quote, 'id' | 'createdAt'>): Promise<Quote> {
	const list = await listQuotes();
	const item: Quote = { id: Date.now().toString(), createdAt: new Date().toISOString(), ...q };
	const next = [item, ...list];
	await AsyncStorage.setItem(KEY, JSON.stringify(next));
	return item;
}

export async function removeQuote(id: string): Promise<void> {
	const list = await listQuotes();
	const next = list.filter((q) => q.id !== id);
	await AsyncStorage.setItem(KEY, JSON.stringify(next));
}

export async function clearQuotes(): Promise<void> {
	await AsyncStorage.setItem(KEY, JSON.stringify([]));
}
