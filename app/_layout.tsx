import { Link, Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { Pressable, Text } from 'react-native';

export default function Layout() {
	return (
		<>
			<StatusBar style='auto' />
			<Stack>
				<Stack.Screen
					name='index'
					options={{
						title: 'CrochetCalc',
						headerRight: () => (
							<Link href='/history' asChild>
								<Pressable>
									<Text style={{ fontWeight: '600' }}>Histórico</Text>
								</Pressable>
							</Link>
						),
					}}
				/>
				<Stack.Screen
					name='history'
					options={{
						title: 'Histórico',
						headerLeft: () => (
							<Link href='/' asChild>
								<Pressable>
									<Text style={{ fontWeight: '600' }}>Início</Text>
								</Pressable>
							</Link>
						),
					}}
				/>
			</Stack>
		</>
	);
}
