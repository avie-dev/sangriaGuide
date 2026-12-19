// Sangrulho types and values seen in the in-game SANGRULHOS panel (F7), from one player's collection,
// transcribed from screenshots on 2026-12-20. This is NOT an official source: the official guide
// (guias_sangrulhos) doesn't list the types or their attribute ranges, only that the panel's ? button
// shows them. Each value is one Sangrulho the player owned, not a minimum or maximum.
// Names and attributes are written exactly as the English client shows them.

export const OBSERVED_ON = '2026-12-20';

export type Rarity = 'Common' | 'Rare' | 'Legendary';

export interface ObservedType {
	name: string;
	attribute: string;
	/** Values seen, per rarity. `unit` is '%' unless the panel showed a flat number. */
	seen: Partial<Record<Rarity, number[]>>;
	unit?: '%' | '';
}

export interface ObservedLineage {
	/** Tab name in the English client. */
	tab: string;
	/** Name the official English guide uses for the same tab. */
	guideName: string;
	/** What the wiki's table shows in the Lineage column. */
	label: string;
	/** Total the tab header showed for this collection. */
	count: number;
	types: ObservedType[];
}

export const LINEAGES: ObservedLineage[] = [
	{
		tab: 'WYVERN',
		guideName: 'DRACONIC',
		label: 'Draconic (Wyvern in the panel)',
		count: 8,
		types: [
			{ name: 'Carnyx', attribute: 'Physical Power', unit: '', seen: { Rare: [11], Common: [6] } },
			{ name: 'Ferrux', attribute: 'Weapon Skill Power', seen: { Rare: [11.3] } },
			{ name: 'Hemaris', attribute: 'Spell Power', unit: '', seen: { Common: [7] } },
			{ name: 'Noctryx', attribute: 'Spell Critical Strike Chance', seen: { Rare: [7.9], Common: [4.6] } },
			{ name: 'Ravoryx', attribute: 'Physical Critical Strike Damage', seen: { Common: [12.6] } },
			{ name: 'Servyx', attribute: 'Minion Damage', seen: { Rare: [14.3] } },
		],
	},
	{
		tab: 'GARGOYLE',
		guideName: 'GARGOYLE',
		label: 'Gargoyle',
		count: 11,
		types: [
			{ name: 'Aegoryx', attribute: 'Damage Reduction', seen: { Rare: [6.1], Common: [3.9, 3.1, 3.1] } },
			{ name: 'Colossyx', attribute: 'Max Health', seen: { Common: [4.7] } },
			{ name: 'Gravux', attribute: 'Physical Resistance', seen: { Rare: [13.1], Common: [7.3] } },
			{ name: 'Hemostyx', attribute: 'Reduced Blood Drain', seen: { Common: [7.3, 7.2] } },
			{ name: 'Scudrix', attribute: 'Shield Efficiency', seen: { Common: [7.6] } },
			{ name: 'Umbryx', attribute: 'Spell Resistance', seen: { Common: [7.0] } },
		],
	},
	{
		tab: 'CROW',
		guideName: 'RAVEN',
		label: 'Raven (Crow in the panel)',
		count: 6,
		types: [
			{ name: 'Arcanyx', attribute: 'Spell Cooldown', seen: { Legendary: [14.0] } },
			{ name: 'Celerux', attribute: 'Movement Speed', seen: { Common: [3.5] } },
			{ name: 'Relicux', attribute: 'Ability Weapon Cooldown', seen: { Common: [5.7] } },
			{ name: 'Sanguyx', attribute: 'Blood Efficiency', seen: { Common: [6.3] } },
			{ name: 'Veloryx', attribute: 'Veil Cooldown', seen: { Common: [4.5, 4.3] } },
		],
	},
	{
		// The tab's name was cut off in the screenshot; the guide calls the fourth tab BAT, and the icons are bats.
		tab: 'BAT',
		guideName: 'BAT',
		label: 'Bat',
		count: 9,
		types: [
			{ name: 'Hexdrain', attribute: 'Spell Life Leech', seen: { Legendary: [13.4], Common: [5.8, 4.8] } },
			{ name: 'Sanctyx', attribute: 'Healing Received', seen: { Common: [7.5, 6.5, 5.5, 5.5, 5.1] } },
			{ name: 'Vitalyx', attribute: 'Health Recovery Bar', seen: { Common: [4.3] } },
		],
	},
];

/** The official guide's quick facts give the total number of types. */
export const OFFICIAL_TYPE_COUNT = 27;
