export type NoveloItem = {
	id?: string;
	metrosUsados?: number | string;
	metrosPorNovelo?: number | string;
	precoNovelo?: number | string;
};

export type PriceParams = {
	novelos?: NoveloItem[];
	metrosUsados?: number | string;
	metrosPorNovelo?: number | string;
	precoNovelo?: number | string;
	itens?: { descricao?: string; custoUnit?: number | string; qtd?: number | string }[];
	horas?: number | string;
	valorHora?: number | string;
	fatorDificuldade?: number | string;
	overheadPct?: number | string;
	taxasPct?: number | string;
	lucroPct?: number | string;
};

export type PriceResult = {
	materiais: number;
	custoFio: number; // total
	materiaisExtras: number;
	maoDeObra: number;
	overhead: number;
	taxas: number;
	lucro: number;
	preco: number;
	// detalhamento por novelo
	fioDetalhado?: { idx: number; custo: number; mu: number; mpn: number; pn: number }[];
};

export function toNumber(v: unknown): number {
	if (v === undefined || v === null || v === '') return 0;
	if (typeof v === 'number') return v;
	const n = String(v)
		.replace(/[^0-9.,-]/g, '')
		.replace(',', '.');
	const p = parseFloat(n);
	return Number.isFinite(p) ? p : 0;
}

export function roundTo50Cents(value: number): number {
	return Math.round(value * 2) / 2; // múltiplos de 0,50
}

export function calcYarnCostSingle({
	metrosUsados,
	metrosPorNovelo,
	precoNovelo,
}: {
	metrosUsados?: number | string;
	metrosPorNovelo?: number | string;
	precoNovelo?: number | string;
}): number {
	const mu = toNumber(metrosUsados);
	const mpn = Math.max(1, toNumber(metrosPorNovelo ?? 170));
	const pn = toNumber(precoNovelo);
	if (mu <= 0 || pn <= 0) return 0;
	return (mu / mpn) * pn;
}

export function calcYarnCostMulti(novelos: NoveloItem[] = []): {
	total: number;
	detalhado: { idx: number; custo: number; mu: number; mpn: number; pn: number }[];
} {
	const detalhado: { idx: number; custo: number; mu: number; mpn: number; pn: number }[] = [];
	let total = 0;
	novelos.forEach((n, idx) => {
		const mu = toNumber(n.metrosUsados);
		const mpn = Math.max(1, toNumber(n.metrosPorNovelo ?? 170));
		const pn = toNumber(n.precoNovelo);
		const custo = mu <= 0 || pn <= 0 ? 0 : (mu / mpn) * pn;
		detalhado.push({ idx, custo, mu, mpn, pn });
		total += custo;
	});
	return { total, detalhado };
}

export function calcMaterials({ itens = [] as NonNullable<PriceParams['itens']> }: PriceParams): number {
	return itens.reduce((acc, it) => acc + toNumber(it.custoUnit) * toNumber(it.qtd ?? 1), 0);
}

export function pricePiece(params?: PriceParams): PriceResult {
	const {
		novelos = [],
		metrosUsados = 0,
		metrosPorNovelo = 170,
		precoNovelo = 15,
		itens = [],
		horas = 0,
		valorHora = 10,
		fatorDificuldade = 1,
		overheadPct = 0.1,
		taxasPct = 0,
		lucroPct = 0.2,
	} = params || {};

	const { total: custoFioMulti, detalhado } = calcYarnCostMulti(novelos);
	const custoFioSingle = calcYarnCostSingle({ metrosUsados, metrosPorNovelo, precoNovelo });
	const custoFio = novelos.length > 0 ? custoFioMulti : custoFioSingle;

	const materiaisExtras = calcMaterials({ itens });
	const materiais = custoFio + materiaisExtras;
	const maoDeObra = toNumber(horas) * toNumber(valorHora) * Math.max(1, toNumber(fatorDificuldade));

	const base = materiais + maoDeObra;
	const overhead = base * Math.max(0, toNumber(overheadPct));
	const subtotal = base + overhead;
	const taxas = subtotal * Math.max(0, toNumber(taxasPct));
	const subtotal2 = subtotal + taxas;
	const lucro = subtotal2 * Math.max(0, toNumber(lucroPct));
	const preco = roundTo50Cents(subtotal2 + lucro);

	return { materiais, custoFio, materiaisExtras, maoDeObra, overhead, taxas, lucro, preco, fioDetalhado: detalhado };
}
