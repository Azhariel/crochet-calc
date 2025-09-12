import { clearQuotes, listQuotes, removeQuote, type Quote } from '@/app/lib/repo';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Alert, Button, FlatList, Pressable, Text, View } from 'react-native';

export default function HistoryScreen() {
	const router = useRouter();
	const [items, setItems] = useState<Quote[]>([]);

	async function reload() {
		setItems(await listQuotes());
	}

	useEffect(() => {
		reload();
	}, []);

	function goHome() {
		router.push('/');
	}

	function onDelete(id: string) {
		Alert.alert('Excluir cotação', 'Tem certeza que deseja excluir esta cotação?', [
			{ text: 'Cancelar', style: 'cancel' },
			{
				text: 'Excluir',
				style: 'destructive',
				onPress: async () => {
					await removeQuote(id);
					await reload();
				},
			},
		]);
	}

	function onClearAll() {
		if (items.length === 0) return;
		Alert.alert('Limpar histórico', `Excluir todas as ${items.length} cotações?`, [
			{ text: 'Cancelar', style: 'cancel' },
			{
				text: 'Excluir tudo',
				style: 'destructive',
				onPress: async () => {
					await clearQuotes();
					await reload();
				},
			},
		]);
	}

	return (
		<View style={{ flex: 1, padding: 16 }}>
			<Text style={{ fontSize: 20, fontWeight: '700', marginBottom: 12 }}>Histórico</Text>
			<FlatList
				data={items}
				keyExtractor={(it) => it.id}
				renderItem={({ item }) => (
					<View style={{ borderWidth: 1, borderColor: '#eee', borderRadius: 10, padding: 12, marginBottom: 10 }}>
						<View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
							<View style={{ flex: 1, paddingRight: 8 }}>
								<Text style={{ fontWeight: '600' }}>{item.nome}</Text>
								<Text style={{ color: '#666' }}>{new Date(item.createdAt).toLocaleString()}</Text>
								<Text style={{ marginTop: 6 }}>Preço: R$ {Number(item.result.preco).toFixed(2)}</Text>
							</View>
							<Pressable onPress={() => onDelete(item.id)} accessibilityLabel={`Excluir ${item.nome}`}>
								<Text style={{ color: '#c00', fontWeight: '700' }}>Excluir</Text>
							</Pressable>
						</View>
					</View>
				)}
				ListEmptyComponent={<Text>Nenhuma cotação ainda.</Text>}
			/>
			<View style={{ height: 8 }} />
			<Button title='Nova cotação' onPress={goHome} />
			<View style={{ height: 8 }} />
			<Button title='Limpar tudo' onPress={onClearAll} color={items.length ? undefined : '#ccc'} />
		</View>
	);
}
