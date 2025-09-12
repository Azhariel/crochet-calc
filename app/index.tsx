import LabeledInput from '@/app/components/LabeledInput';
import ResultCard from '@/app/components/ResultCard';
import { pricePiece } from '@/app/lib/pricing';
import { addQuote } from '@/app/lib/repo';
import { useRouter } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { Alert, Button, Pressable, ScrollView, Text, View } from 'react-native';

type NoveloUI = { id: string; metrosUsados: string; metrosPorNovelo: string; precoNovelo: string };

function uid() {
	return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

export default function CalculatorScreen() {
	const router = useRouter();
	const [novelos, setNovelos] = useState<NoveloUI[]>([
		{ id: uid(), metrosUsados: '150', metrosPorNovelo: '170', precoNovelo: '15' },
	]);

	const [nome, setNome] = useState('Peça de crochê');
	const [horas, setHoras] = useState('3');
	const [valorHora, setValorHora] = useState('12');
	const [fatorDificuldade, setFatorDificuldade] = useState('1.1');
	const [overheadPct, setOverheadPct] = useState('0.1');
	const [taxasPct, setTaxasPct] = useState('0.05');
	const [lucroPct, setLucroPct] = useState('0.2');

	const result = useMemo(
		() =>
			pricePiece({
				novelos,
				horas,
				valorHora,
				fatorDificuldade,
				overheadPct,
				taxasPct,
				lucroPct,
				itens: [],
			}),
		[novelos, horas, valorHora, fatorDificuldade, overheadPct, taxasPct, lucroPct]
	);

	function onChangeNovelo(id: string, key: keyof NoveloUI, value: string) {
		setNovelos((prev) => prev.map((n) => (n.id === id ? { ...n, [key]: value } : n)));
	}

	function addNovelo() {
		setNovelos((prev) => [...prev, { id: uid(), metrosUsados: '', metrosPorNovelo: '170', precoNovelo: '' }]);
	}

	function removeNovelo(id: string) {
		setNovelos((prev) => prev.filter((n) => n.id !== id));
	}

	async function onSave() {
		await addQuote({
			nome: 'Peça de crochê',
			params: { novelos, horas, valorHora, fatorDificuldade, overheadPct, taxasPct, lucroPct },
			result,
		});
		Alert.alert('Salvo', 'Cotação adicionada ao histórico.');
		router.push('/history');
	}

	function goHistory() {
		router.push('/history');
	}

	return (
		<ScrollView contentContainerStyle={{ padding: 16, gap: 8 }}>
			<Text style={{ fontSize: 22, fontWeight: '700', marginBottom: 8 }}>CrochetCalc</Text>

			<LabeledInput label='Nome da peça' value={nome} onChangeText={setNome} keyboardType='default' />
			<Text style={{ fontWeight: '700', marginTop: 4, marginBottom: 4 }}>Fio (vários novelos)</Text>
			{novelos.map((n, idx) => (
				<View
					key={n.id}
					style={{ borderWidth: 1, borderColor: '#eee', borderRadius: 10, padding: 10, marginBottom: 8 }}
				>
					<Text style={{ fontWeight: '600', marginBottom: 6 }}>Novelo #{idx + 1}</Text>
					<LabeledInput
						label='Metros usados'
						value={n.metrosUsados}
						onChangeText={(v) => onChangeNovelo(n.id, 'metrosUsados', v)}
						suffix='m'
					/>
					<LabeledInput
						label='Metros por novelo'
						value={n.metrosPorNovelo}
						onChangeText={(v) => onChangeNovelo(n.id, 'metrosPorNovelo', v)}
						suffix='m/novelo'
					/>
					<LabeledInput
						label='Preço do novelo'
						value={n.precoNovelo}
						onChangeText={(v) => onChangeNovelo(n.id, 'precoNovelo', v)}
						suffix='R$'
					/>
					{novelos.length > 1 ? (
						<View style={{ alignItems: 'flex-end' }}>
							<Pressable onPress={() => removeNovelo(n.id)}>
								<Text style={{ color: '#c00', fontWeight: '600' }}>Remover novelo</Text>
							</Pressable>
						</View>
					) : null}
				</View>
			))}
			<Button title='Adicionar novelo' onPress={addNovelo} />

			<View style={{ height: 8 }} />
			<LabeledInput label='Horas trabalhadas' value={horas} onChangeText={setHoras} suffix='h' />
			<LabeledInput label='Valor da hora' value={valorHora} onChangeText={setValorHora} suffix='R$/h' />
			<LabeledInput
				label='Fator de dificuldade'
				value={fatorDificuldade}
				onChangeText={setFatorDificuldade}
				suffix='ex.: 1.0 a 1.5'
			/>

			<LabeledInput label='Overhead (%)' value={overheadPct} onChangeText={setOverheadPct} suffix='ex.: 0.10 = 10%' />
			<LabeledInput label='Taxas (%)' value={taxasPct} onChangeText={setTaxasPct} suffix='marketplace/maquininha' />
			<LabeledInput label='Lucro (%)' value={lucroPct} onChangeText={setLucroPct} suffix='ex.: 0.20 = 20%' />

			<ResultCard result={result} />

			<View style={{ height: 12 }} />
			<Button title='Salvar no histórico' onPress={onSave} />
			<View style={{ height: 8 }} />
			<Button title='Ver histórico' onPress={goHistory} />
		</ScrollView>
	);
}
