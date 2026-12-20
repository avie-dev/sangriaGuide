// Sangrulho types and their main attribute, copied from the in-game SANGRULHOS panel (F7) on
// 2026-12-20. This is NOT an official source: the official guide (guias_sangrulhos) doesn't list the
// types, only that the panel's ? button shows them. Names and attributes are written exactly as the
// English client shows them.

export interface ObservedType {
	name: string;
	attribute: string;
}

export interface ObservedLineage {
	/** Tab name in the English client. */
	tab: string;
	/** Name the official English guide uses for the same tab. */
	guideName: string;
	/** What the wiki's table shows in the Lineage column. */
	label: string;
	types: ObservedType[];
}

export const LINEAGES: ObservedLineage[] = [
	{
		tab: 'WYVERN',
		guideName: 'DRACONIC',
		label: 'Draconic (Wyvern in the panel)',
		types: [
			{ name: 'Carnyx', attribute: 'Physical Power' },
			{ name: 'Ferrux', attribute: 'Weapon Skill Power' },
			{ name: 'Hemaris', attribute: 'Spell Power' },
			{ name: 'Noctryx', attribute: 'Spell Critical Strike Chance' },
			{ name: 'Ravoryx', attribute: 'Physical Critical Strike Damage' },
			{ name: 'Servyx', attribute: 'Minion Damage' },
		],
	},
	{
		tab: 'GARGOYLE',
		guideName: 'GARGOYLE',
		label: 'Gargoyle',
		types: [
			{ name: 'Aegoryx', attribute: 'Damage Reduction' },
			{ name: 'Colossyx', attribute: 'Max Health' },
			{ name: 'Gravux', attribute: 'Physical Resistance' },
			{ name: 'Hemostyx', attribute: 'Reduced Blood Drain' },
			{ name: 'Scudrix', attribute: 'Shield Efficiency' },
			{ name: 'Umbryx', attribute: 'Spell Resistance' },
		],
	},
	{
		tab: 'CROW',
		guideName: 'RAVEN',
		label: 'Raven (Crow in the panel)',
		types: [
			{ name: 'Arcanyx', attribute: 'Spell Cooldown' },
			{ name: 'Celerux', attribute: 'Movement Speed' },
			{ name: 'Relicux', attribute: 'Ability Weapon Cooldown' },
			{ name: 'Sanguyx', attribute: 'Blood Efficiency' },
			{ name: 'Veloryx', attribute: 'Veil Cooldown' },
		],
	},
	{
		// The guide calls the fourth tab BAT; its name in the English panel wasn't visible in the screenshot.
		tab: 'BAT',
		guideName: 'BAT',
		label: 'Bat',
		types: [
			{ name: 'Hexdrain', attribute: 'Spell Life Leech' },
			{ name: 'Sanctyx', attribute: 'Healing Received' },
			{ name: 'Vitalyx', attribute: 'Health Recovery Bar' },
		],
	},
];

/** The official guide's quick facts give the total number of types. */
export const OFFICIAL_TYPE_COUNT = 27;
