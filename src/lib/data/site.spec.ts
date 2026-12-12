import { describe, expect, it } from 'vitest';
import { featuredRecording, recordings, roughIdeas } from './site';

const existingTitles = [
	'Always',
	'Catharsis',
	'Escape',
	'I Wanna Be Normal',
	'In a Jam',
	'Not Gonna Be OK',
	'Tomorrow',
	'Under the Moon',
	'Walk of a King',
	'Westward'
] as const;

const newTitles = [
	'Racecar',
	'Bassic',
	'Crushing It',
	'Hopeless',
	'Lydia',
	'Morning Activity',
	'Rocket Science',
	'Stay Out',
	'Sunday',
	'Taking Over',
	'Testing Fate',
	'The Darkness of Destiny',
	'The Sea'
] as const;

const supersededDemos = ['Demo 26', 'Demo 28', 'Demo 30', 'Demo 31'] as const;

describe('site recordings', () => {
	it('keeps all existing tracks, adds the new ones, and features Racecar', () => {
		expect(recordings).toHaveLength(23);
		expect(recordings.filter((recording) => recording.featured)).toEqual([
			expect.objectContaining({ title: 'Racecar', featured: true, isNew: true })
		]);
		expect(featuredRecording.title).toBe('Racecar');

		for (const title of existingTitles) {
			const recording = recordings.find((item) => item.title === title);
			expect(recording, title).toBeDefined();
			expect(recording?.isNew).toBeUndefined();
			expect(recording?.featured).toBe(false);
			expect(recording?.audioPath).toBe(`audio/sam/${title} - Preview - v1 - Audio.mp3`);
		}

		for (const title of newTitles) {
			const recording = recordings.find((item) => item.title === title);
			expect(recording, title).toBeDefined();
			expect(recording?.isNew).toBe(true);
			expect(recording?.audioPath).toBe(`audio/sam/${title} - Preview - v1 - Audio.mp3`);
		}
	});

	it('orders the featured track first, then remaining titles alphabetically', () => {
		expect(recordings[0]?.title).toBe('Racecar');
		expect(recordings.slice(1).map((recording) => recording.title)).toEqual(
			recordings
				.slice(1)
				.map((recording) => recording.title)
				.toSorted((a, b) => a.localeCompare(b))
		);
	});
});

describe('site rough ideas', () => {
	it('drops superseded demos and leaves the remaining six intact', () => {
		const titles = roughIdeas.map((idea) => idea.title);

		expect(titles).toEqual([
			'Another Sound of Sadness',
			'Demo 15',
			'Demo 27',
			'Demo 34',
			'Demo 39',
			'Slither'
		]);

		for (const title of supersededDemos) {
			expect(titles).not.toContain(title);
		}

		expect(roughIdeas.every((idea) => idea.isNew !== true)).toBe(true);
	});
});
