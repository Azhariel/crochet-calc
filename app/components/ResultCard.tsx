import type { PriceResult } from '@/app/lib/pricing';
import React from 'react';
import { Text, View } from 'react-native';

type Props = { result?: PriceResult };

const Row = ({ label, value }: { label: string; value: number }) => (
	<View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
		<Text>{label}</Text>
		<Text>{`R$ ${value.toFixed(2)}`}</Text>
	</View>
);

export default function ResultCard({ result }: Props) {
	if (!result) return null;

	return (
		<View style={{ borderWidth: 1, borderColor: '#ddd', borderRadius: 12, padding: 12, gap: 6 }}>
			<Row label='Materiais (fio + extras)' value={result.materiais} />
			<Row label='Fio (total)' value={result.custoFio} />

			{Array.isArray(result.fioDetalhado) && result.fioDetalhado.length > 0 && (
				<View style={{ paddingLeft: 8, gap: 4 }}>
					{result.fioDetalhado.map((f, i) => (
						<Row key={i} label={`— Novelo #${i + 1}`} value={f.custo} />
					))}
				</View>
			)}

			<Row label='Extras' value={result.materiaisExtras} />
			<Row label='Mão de obra' value={result.maoDeObra} />
			<Row label='Overhead' value={result.overhead} />
			<Row label='Taxas' value={result.taxas} />
			<Row label='Lucro' value={result.lucro} />

			<View style={{ height: 1, backgroundColor: '#eee', marginVertical: 8 }} />
			<View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
				<Text style={{ fontWeight: '700' }}>Preço sugerido</Text>
				<Text style={{ fontWeight: '700' }}>{`R$ ${result.preco.toFixed(2)}`}</Text>
			</View>
		</View>
	);
}
