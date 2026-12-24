export const brand = {
  name: "Ashritha Supermarket",
  group: "Part of Ashritha Group",
  tagline: "Fresh everyday essentials, close to home.",
  description: "Discover Ashritha Supermarket — a welcoming place to explore grocery departments, everyday essentials and the in-store experience."
};

export const departments = [
  { slug: "produce", name: "Fresh produce", description: "Bring colour to everyday meals with fruits and vegetables for snacks, salads and home-cooked favourites.", image: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=900&q=85", alt: "Fresh vegetables displayed at a grocery market" },
  { slug: "rice-pulses", name: "Rice and pulses", description: "Discover pantry staples at the heart of much-loved meals, from daily rice dishes to comforting dals and pulses.", image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=900&q=85", alt: "Rice grains in a bowl" },
  { slug: "dairy", name: "Dairy", description: "Explore everyday dairy essentials for breakfast, tea time, cooking and family meals.", image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&w=900&q=85", alt: "Fresh milk being poured into a glass" },
  { slug: "cooking-essentials", name: "Cooking essentials", description: "Find inspiration behind everyday cooking with pantry ingredients, spices, condiments and kitchen staples.", image: "https://images.unsplash.com/photo-1532336414038-cf19250c5757?auto=format&fit=crop&w=900&q=85", alt: "Colourful spices and cooking ingredients" },
  { slug: "snacks", name: "Snacks", description: "A category for tea-time favourites, quick bites and treats to share with family and friends.", image: "https://images.unsplash.com/photo-1621939514649-280e2aa2f3a9?auto=format&fit=crop&w=900&q=85", alt: "A selection of snack foods" },
  { slug: "home-care", name: "Home care", description: "Explore household care essentials that support everyday cleaning and home routines.", image: "https://images.unsplash.com/photo-1585421514738-01798e348b17?auto=format&fit=crop&w=900&q=85", alt: "Neatly arranged home cleaning supplies" }
] as const;

export const sampleStores = [
  { name: "Demo Market A", area: "Sample area A", note: "Illustrative sample listing. Official address, opening hours and directions have not been supplied." },
  { name: "Demo Market B", area: "Sample area B", note: "Illustrative sample listing. Official address, opening hours and directions have not been supplied." }
] as const;

export const primaryNavigation = [
  ["Home", "/"],
  ["Departments", "/departments/"],
  ["Experience", "/experience/"],
  ["Stores", "/stores/"],
  ["About", "/about/"],
  ["Contact", "/contact/"]
] as const;

export const footerNavigation = [
  ["About", "/about/"],
  ["Departments", "/departments/"],
  ["Experience", "/experience/"],
  ["Stores", "/stores/"],
  ["Contact", "/contact/"],
  ["Privacy", "/privacy/"]
] as const;

export const publicRoutes = ["/", "/departments/", "/experience/", "/stores/", "/about/", "/contact/", "/privacy/"] as const;

export const editorialStories = [
  { title: "Tomato pappu", description: "A comforting home-style favourite that celebrates simple pantry ingredients.", image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85", alt: "A bowl of comforting home-cooked lentil dish" },
  { title: "Lemon rice", description: "A bright everyday meal inspired by familiar flavours and kitchen staples.", image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=900&q=85", alt: "A prepared rice dish served in a bowl" },
  { title: "Vegetable upma", description: "An everyday breakfast idea with vegetables and familiar pantry essentials.", image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=85", alt: "A warm Indian breakfast dish" }
] as const;
