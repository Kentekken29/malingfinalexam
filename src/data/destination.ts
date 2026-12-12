export type Highlight = {
	title: string;
	slug: string;
	category: 'Landmark' | 'Festival';
	location: string;
	description: string;
	image: string;
	imageAlt: string;
	imageCredit?: string;
	imageSource?: string;
};

export const landmarks: Highlight[] = [
	{
		title: 'Paoay Church',
		slug: 'paoay-church',
		category: 'Landmark',
		location: 'Paoay, Ilocos Norte',
		description:
			'A UNESCO-listed Baroque church, celebrated for its massive buttresses and earthquake-resilient design.',
		image:
			'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/Paoay_Church_Ilocos_Norte_Philippines.jpg/1280px-Paoay_Church_Ilocos_Norte_Philippines.jpg',
		imageAlt: 'Paoay Church with its massive earthquake-resistant buttresses',
		imageCredit: 'Philip Nalangan · CC BY 4.0',
		imageSource: 'https://commons.wikimedia.org/wiki/File:Paoay_Church_Ilocos_Norte_Philippines.jpg',
	},
	{
		title: 'Sinking Bell Tower',
		slug: 'sinking-bell-tower',
		category: 'Landmark',
		location: 'Laoag City, Ilocos Norte',
		description:
			'Laoag’s centuries-old bell tower is known for gradually settling into the soft ground beneath it.',
		image:
			'https://upload.wikimedia.org/wikipedia/commons/b/be/Laoag_Sinking_Bell_Tower.jpg',
		imageAlt: 'The Sinking Bell Tower of Laoag',
		imageCredit: 'Nasugbu batangas and Jayzl Nebre-Villafania · CC BY 3.0',
		imageSource: 'https://commons.wikimedia.org/wiki/File:Laoag_Sinking_Bell_Tower.jpg',
	},
	{
		title: 'Malacañang of the North',
		slug: 'malacanang-of-the-north',
		category: 'Landmark',
		location: 'Paoay, Ilocos Norte',
		description:
			'A lakeside heritage house overlooking Paoay Lake, now open as a museum of regional history.',
		image:
			'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Malaca%C3%B1ang_of_the_North%2C_Paoay%2C_Ilocos_Norte%2C_Apr_2025_%283%29.jpg/1280px-Malaca%C3%B1ang_of_the_North%2C_Paoay%2C_Ilocos_Norte%2C_Apr_2025_%283%29.jpg',
		imageAlt: 'Elegant heritage house beside a calm lake',
		imageCredit: 'Ralff Nestor Nacor · CC BY-SA 4.0',
		imageSource:
			'https://commons.wikimedia.org/wiki/File:Malaca%C3%B1ang_of_the_North,_Paoay,_Ilocos_Norte,_Apr_2025_(3).jpg',
	},
	{
		title: 'La Paz Sand Dunes',
		slug: 'la-paz-sand-dunes',
		category: 'Landmark',
		location: 'La Paz, Laoag City',
		description:
			'Explore a sweeping coastal landscape of golden dunes, open sky, and adventurous local trails.',
		image:
			'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/4x4_riders_at_La_Paz_Sand_Dunes%2C_Laoag%2C_2015.jpg/1280px-4x4_riders_at_La_Paz_Sand_Dunes%2C_Laoag%2C_2015.jpg',
		imageAlt: 'Visitors riding across La Paz Sand Dunes in Laoag',
		imageCredit: 'Luzviminda7641 · CC0',
		imageSource:
			'https://commons.wikimedia.org/wiki/File:4x4_riders_at_La_Paz_Sand_Dunes,_Laoag,_2015.jpg',
	},
	{
		title: 'Saint Monica Parish Church',
		slug: 'saint-monica-parish-church',
		category: 'Landmark',
		location: 'Sarrat, Ilocos Norte',
		description:
			'Explore a historic church complex known for its striking brick facade and centuries-old religious architecture.',
		image:
			'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/Sarrat_Church_-_Sarrat%2C_Ilocos_Norte.jpg/1280px-Sarrat_Church_-_Sarrat%2C_Ilocos_Norte.jpg',
		imageAlt: 'Facade of Saint Monica Parish Church in Sarrat',
		imageCredit: 'M0N FEDERE MD · CC BY-SA 3.0',
		imageSource: 'https://commons.wikimedia.org/wiki/File:Sarrat_Church_-_Sarrat,_Ilocos_Norte.jpg',
	},
	{
		title: 'Cape Bojeador Lighthouse',
		slug: 'cape-bojeador-lighthouse',
		category: 'Landmark',
		location: 'Burgos, Ilocos Norte',
		description:
			'Visit a 19th-century lighthouse standing above the rugged northwestern coastline.',
		image:
			'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/Cape_Bojeador_Lighthouse%2C_Burgos%2C_Ilocos_Norte.JPG/1280px-Cape_Bojeador_Lighthouse%2C_Burgos%2C_Ilocos_Norte.JPG',
		imageAlt: 'Cape Bojeador Lighthouse overlooking the Ilocos Norte coast',
		imageCredit: 'Ma. Isabel Sheila Solidum · CC BY-SA 3.0',
		imageSource:
			'https://commons.wikimedia.org/wiki/File:Cape_Bojeador_Lighthouse,_Burgos,_Ilocos_Norte.JPG',
	},
];

export const festivals: Highlight[] = [
	{
		title: 'Pamulinawen Festival',
		slug: 'pamulinawen-festival',
		category: 'Festival',
		location: 'Laoag City, Ilocos Norte',
		description:
			'Laoag’s annual city celebration brings street dancing, music, and Ilocano pride into the streets.',
		image:
			'https://upload.wikimedia.org/wikipedia/commons/2/2b/Traditional_dance_during_pamulinawen.jpg',
		imageAlt: 'Traditional dance during the Pamulinawen grand parade in Laoag',
		imageCredit: 'Cloverfly09 · CC BY-SA 4.0',
		imageSource: 'https://commons.wikimedia.org/wiki/File:Traditional_dance_during_pamulinawen.jpg',
	},
	{
		title: 'Guling-Guling Festival',
		slug: 'guling-guling-festival',
		category: 'Festival',
		location: 'Paoay, Ilocos Norte',
		description:
			'A lively pre-Lenten tradition in Paoay, bringing the community together through local customs, dancing, and food.',
		image:
			'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1200&q=85',
		imageAlt: 'Community gathering at an outdoor music and dance festival',
	},
	{
		title: 'Tan-ok ni Ilocano Festival',
		slug: 'tan-ok-ni-ilocano-festival',
		category: 'Festival',
		location: 'Laoag City, Ilocos Norte',
		description:
			'A provincial festival of festivals, bringing Ilocos Norte communities together to share Ilocano dance, music, and traditions.',
		image:
			'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=85',
		imageAlt: 'Performers and audience gathered for a lively cultural celebration',
	},
	{
		title: 'Empanada Festival',
		slug: 'empanada-festival',
		category: 'Festival',
		location: 'Batac City, Ilocos Norte',
		description:
			'Celebrate Batac’s signature empanada with local food, community festivities, and a taste of Ilocano pride.',
		image:
			'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Empanada_Festival%2C_Batac%2C_Ilocos_Norte.jpg/1280px-Empanada_Festival%2C_Batac%2C_Ilocos_Norte.jpg',
		imageAlt: 'Crowds gathered at the Empanada Festival in Batac',
		imageCredit: 'Ralff Nestor Nacor · CC BY-SA 4.0',
		imageSource: 'https://commons.wikimedia.org/wiki/File:Empanada_Festival,_Batac,_Ilocos_Norte.jpg',
	},
];

export const featuredHighlights = [
	landmarks[0],
	landmarks[3],
	festivals[0],
];

const homeGallerySlugs = new Set([
	'sinking-bell-tower',
	'malacanang-of-the-north',
	'cape-bojeador-lighthouse',
]);

export const homeGallery = landmarks.filter((landmark) =>
	homeGallerySlugs.has(landmark.slug),
);

export const festivalVisitorEtiquette = [
	'Ask permission before photographing performers, vendors, or community members.',
	'Follow instructions from event marshals and respect barriers, procession routes, and sacred spaces.',
	'Support local vendors, keep shared areas clean, and dispose of waste responsibly.',
	'Festival schedules can change; confirm dates, road closures, and access details with local organizers.',
];

export const visitorInformation = [
	{
		title: 'Getting to Laoag and Paoay',
		description:
			'Laoag is served by Laoag International Airport and by intercity buses from Manila and other northern cities. From Laoag, local jeepneys, tricycles, taxis, and arranged transfers can take you toward Paoay. Check current routes, fares, flight schedules, and road conditions before departure.',
	},
	{
		title: 'When to visit',
		description:
			'November through May is generally the drier part of the year; December to February is often cooler, while March to May can be very hot. June through October brings greater rain and typhoon risk. Check the forecast and local advisories, and confirm festival dates because schedules may change.',
	},
	{
		title: 'Tourism office hours',
		description:
			'For planning, allow for typical local-government office hours: Monday to Friday, around 8:00 a.m. to 5:00 p.m. Philippine time, excluding public holidays. Tourism desk hours and locations can vary; contact the Laoag City or Paoay Municipal Tourism Office directly before making a special trip.',
	},
];
