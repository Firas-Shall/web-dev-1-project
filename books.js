let books = JSON.parse(localStorage.getItem("books"));

if (books === null || books.length === 0) {
    function randomId() {
        return "BK-" + Math.floor(Math.random() * 1000000);
    }

    books = [
        {
        id: randomId(),
        title: "The Silent Forest",
        author: "Elena Hart",
        genre: "Fantasy",
        year: 2017,
        cover: "https://picsum.photos/200/300?random=1",
        description: "A young ranger uncovers an ancient curse lurking beneath the quiet trees of an enchanted forest.",
        rating: 0
    },
    {
        id: randomId(),
        title: "Echoes of Tomorrow",
        author: "Miles Carter",
        genre: "Science Fiction",
        year: 2021,
        cover: "https://picsum.photos/200/300?random=2",
        description: "A physicist discovers messages from the future warning of an approaching disaster.",
        rating: 0
    },
    {
        id: randomId(),
        title: "Shadows in the Alley",
        author: "Nora Slate",
        genre: "Mystery",
        year: 2015,
        cover: "https://picsum.photos/200/300?random=3",
        description: "A detective unravels disappearances linked to a forgotten alleyway.",
        rating: 0
    },
    {
        id: randomId(),
        title: "The Last Monarch",
        author: "Adrian Cole",
        genre: "Historical Fiction",
        year: 2019,
        cover: "https://picsum.photos/200/300?random=4",
        description: "The final days of a fallen kingdom told through its last royal heir.",
        rating: 0
    },
    {
        id: randomId(),
        title: "Falling Into Stars",
        author: "Liam Hayes",
        genre: "Romance",
        year: 2020,
        cover: "https://picsum.photos/200/300?random=5",
        description: "Two strangers bond through astronomy, discovering love among the stars.",
        rating: 0
    },
    {
        id: randomId(),
        title: "Beyond the Nebula",
        author: "Dr. Kevin Ross",
        genre: "Science",
        year: 2018,
        cover: "https://picsum.photos/200/300?random=6",
        description: "A deep exploration into interstellar clouds and the birth of stars.",
        rating: 0
    },
    {
        id: randomId(),
        title: "The War of Ashes",
        author: "Riley Morgan",
        genre: "Fantasy",
        year: 2016,
        cover: "https://picsum.photos/200/300?random=7",
        description: "A warrior must unite rival clans as a dark force rises from ancient ashes.",
        rating: 0
    },
    {
        id: randomId(),
        title: "Blueprints of Life",
        author: "Sofia Baker",
        genre: "Biography",
        year: 2014,
        cover: "https://picsum.photos/200/300?random=8",
        description: "The story of a self-made architect who reshaped modern cities.",
        rating: 0
    },
    {
        id: randomId(),
        title: "Mind Over Matter",
        author: "Dr. Jenna Klein",
        genre: "Self-Help",
        year: 2023,
        cover: "https://picsum.photos/200/300?random=9",
        description: "A guide to rewiring negative thinking and building resilience.",
        rating: 0
    },
    {
        id: randomId(),
        title: "Broken City Lights",
        author: "Tyler Quinn",
        genre: "Drama",
        year: 2018,
        cover: "https://picsum.photos/200/300?random=10",
        description: "A musician navigates love and ambition in a bustling city.",
        rating: 0
    },
    {
        id: randomId(),
        title: "The Quantum Key",
        author: "Alan Vega",
        genre: "Thriller",
        year: 2022,
        cover: "https://picsum.photos/200/300?random=11",
        description: "A stolen quantum device could rewrite reality — and must be stopped.",
        rating: 0
    },
    {
        id: randomId(),
        title: "Canvas of Dreams",
        author: "Maya Torres",
        genre: "Art",
        year: 2013,
        cover: "https://picsum.photos/200/300?random=12",
        description: "A painter struggles to find her artistic identity.",
        rating: 0
    },
    {
        id: randomId(),
        title: "Waves of Silence",
        author: "Clara Jennings",
        genre: "Romance",
        year: 2016,
        cover: "https://picsum.photos/200/300?random=13",
        description: "A seaside town sets the stage for healing and rediscovered love.",
        rating: 0
    },
    {
        id: randomId(),
        title: "The Lost Expedition",
        author: "Victor Stone",
        genre: "Adventure",
        year: 2019,
        cover: "https://picsum.photos/200/300?random=14",
        description: "A team searches for a legendary civilization deep in the Amazon.",
        rating: 0
    },
    {
        id: randomId(),
        title: "Parallel Minds",
        author: "Ivy Jordan",
        genre: "Psychological Fiction",
        year: 2020,
        cover: "https://picsum.photos/200/300?random=15",
        description: "Two parallel lives begin mirroring each other in mysterious ways.",
        rating: 0
    },
    {
        id: randomId(),
        title: "The Eternal Empire",
        author: "James Arwin",
        genre: "Historical Fiction",
        year: 2021,
        cover: "https://picsum.photos/200/300?random=16",
        description: "A saga about the rise and fall of a mighty empire.",
        rating: 0
    },
    {
        id: randomId(),
        title: "Crimson Code",
        author: "Ethan Wilde",
        genre: "Cyberpunk",
        year: 2022,
        cover: "https://picsum.photos/200/300?random=17",
        description: "An ex-hacker uncovers a conspiracy in a neon-lit future.",
        rating: 0
    },
    {
        id: randomId(),
        title: "The Art of Stillness",
        author: "Grace Liu",
        genre: "Philosophy",
        year: 2012,
        cover: "https://picsum.photos/200/300?random=18",
        description: "A minimalist reflection on finding clarity in chaos.",
        rating: 0
    },
    {
        id: randomId(),
        title: "Frostbite Mountain",
        author: "Harper Ellis",
        genre: "Adventure",
        year: 2015,
        cover: "https://picsum.photos/200/300?random=19",
        description: "A mountaineer faces danger and self-discovery on a deadly climb.",
        rating: 0
    },
    {
        id: randomId(),
        title: "Strings Attached",
        author: "Daniel Monroe",
        genre: "Drama",
        year: 2014,
        cover: "https://picsum.photos/200/300?random=20",
        description: "A violin prodigy confronts fame and family secrets.",
        rating: 0
    },
    {
        id: randomId(),
        title: "The Forgotten Heir",
        author: "Eliza Grant",
        genre: "Fantasy",
        year: 2020,
        cover: "https://picsum.photos/200/300?random=21",
        description: "An outcast learns she is the last heir to a magical kingdom.",
        rating: 0
    },
    {
        id: randomId(),
        title: "Under the Crimson Sky",
        author: "Maxwell Ford",
        genre: "Romance",
        year: 2023,
        cover: "https://picsum.photos/200/300?random=22",
        description: "A war correspondent finds love amidst chaos.",
        rating: 0
    },
    {
        id: randomId(),
        title: "Blueprint for Chaos",
        author: "Hannah Rhodes",
        genre: "Thriller",
        year: 2017,
        cover: "https://picsum.photos/200/300?random=23",
        description: "An urban planner uncovers a hidden criminal network.",
        rating: 0
    },
    {
        id: randomId(),
        title: "Invisible Threads",
        author: "Noah Pierce",
        genre: "Mystery",
        year: 2018,
        cover: "https://picsum.photos/200/300?random=24",
        description: "A journalist investigates crimes only he seems to notice.",
        rating: 0
    },
    {
        id: randomId(),
        title: "The Last Equation",
        author: "Dr. Aaron Flint",
        genre: "Science Fiction",
        year: 2021,
        cover: "https://picsum.photos/200/300?random=25",
        description: "A mathematician discovers a formula predicting world events.",
        rating: 0
    }
    ];

    localStorage.setItem("books", JSON.stringify(books));
}



