import React from 'react';
import { Text, TextInput, TextInputProps, View } from 'react-native';

type Props = {
	label: string;
	suffix?: string;
} & Pick<TextInputProps, 'keyboardType' | 'value' | 'onChangeText' | 'placeholder'>;

export default function LabeledInput({
	label,
	suffix,
	keyboardType = 'numeric',
	value,
	onChangeText,
	placeholder,
}: Props) {
	return (
		<View style={{ marginBottom: 12 }}>
			<Text style={{ fontWeight: '600', marginBottom: 6 }}>{label}</Text>
			<View
				style={{ borderWidth: 1, borderColor: '#ddd', borderRadius: 10, paddingHorizontal: 12, paddingVertical: 8 }}
			>
				<TextInput
					placeholder={placeholder}
					keyboardType={keyboardType}
					value={value}
					onChangeText={onChangeText}
					style={{ fontSize: 16 }}
				/>
			</View>
			{suffix ? <Text style={{ color: '#666', marginTop: 4 }}>{suffix}</Text> : null}
		</View>
	);
}
