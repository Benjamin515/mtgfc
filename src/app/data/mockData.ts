export interface Player {
  id: string;
  name: string;
  position: string;
  jerseyNumber: number;
  age: number;
  nationality: string;
  biography: string;
  appearances: number;
  goals: number;
  assists: number;
  yellowCards: number;
  redCards: number;
  image: string;
  joinDate: string;
  previousClub?: string;
  height: string;
  weight: string;
}

export interface Match {
  id: string;
  homeTeam: string;
  awayTeam: string;
  homeScore?: number;
  awayScore?: number;
  date: string;
  time: string;
  venue: string;
  competition: string;
  status: 'scheduled' | 'live' | 'completed';
  attendance?: number;
  referee?: string;
  events?: MatchEvent[];
}

export interface MatchEvent {
  type: 'goal' | 'yellow_card' | 'red_card' | 'substitution';
  player: string;
  minute: number;
  team: 'home' | 'away';
  assistedBy?: string;
}

export interface NewsArticle {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  category: string;
  publishedDate: string;
  author: string;
  tags: string[];
}

export interface Tournament {
  id: string;
  name: string;
  type: string;
  organizer: string;
  startDate: string;
  endDate: string;
  venue: string;
  logo?: string;
  description: string;
  status: 'upcoming' | 'ongoing' | 'completed';
  matches: Match[];
}

export interface StandingsTeam {
  position: number;
  team: string;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  goalsFor: number;
  goalsAgainst: number;
  goalDifference: number;
  points: number;
  form: ('W' | 'D' | 'L')[];
}

export interface MediaItem {
  id: string;
  type: 'photo' | 'video';
  title: string;
  thumbnail: string;
  url: string;
  category: string;
  date: string;
}

export interface Sponsor {
  id: string;
  name: string;
  logo: string;
  category: 'title' | 'main' | 'official' | 'partner';
  website?: string;
  description: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  sizes?: string[];
  inStock: boolean;
}

// Mock Players Data
export const mockPlayers: Player[] = [
  {
    id: '1',
    name: 'John Mwenda',
    position: 'Goalkeeper',
    jerseyNumber: 1,
    age: 28,
    nationality: 'Kenya',
    biography: 'Experienced goalkeeper with excellent reflexes and shot-stopping abilities. Has been with Mitunguu United for 5 seasons.',
    appearances: 87,
    goals: 0,
    assists: 2,
    yellowCards: 3,
    redCards: 0,
    image: 'https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=600',
    joinDate: '2021-01-15',
    previousClub: 'Meru Warriors FC',
    height: '185cm',
    weight: '82kg',
  },
  {
    id: '2',
    name: 'Patrick Kariuki',
    position: 'Defender',
    jerseyNumber: 4,
    age: 26,
    nationality: 'Kenya',
    biography: 'Solid defender known for his tackling and aerial prowess. Captain of the team.',
    appearances: 95,
    goals: 8,
    assists: 5,
    yellowCards: 15,
    redCards: 1,
    image: 'https://images.unsplash.com/photo-1541123603104-512919d6a96c?w=600',
    joinDate: '2020-06-01',
    height: '182cm',
    weight: '78kg',
  },
  {
    id: '3',
    name: 'David Njeru',
    position: 'Defender',
    jerseyNumber: 5,
    age: 24,
    nationality: 'Kenya',
    biography: 'Young and energetic defender with great positioning and ball distribution skills.',
    appearances: 72,
    goals: 3,
    assists: 7,
    yellowCards: 8,
    redCards: 0,
    image: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=600',
    joinDate: '2021-08-20',
    height: '178cm',
    weight: '75kg',
  },
  {
    id: '4',
    name: 'Samuel Mutua',
    position: 'Midfielder',
    jerseyNumber: 8,
    age: 25,
    nationality: 'Kenya',
    biography: 'Box-to-box midfielder with exceptional work rate and passing range.',
    appearances: 88,
    goals: 12,
    assists: 18,
    yellowCards: 12,
    redCards: 0,
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600',
    joinDate: '2020-12-10',
    height: '176cm',
    weight: '72kg',
  },
  {
    id: '5',
    name: 'James Kimathi',
    position: 'Midfielder',
    jerseyNumber: 10,
    age: 27,
    nationality: 'Kenya',
    biography: 'Creative playmaker and team\'s main source of assists. Known for his vision and technique.',
    appearances: 92,
    goals: 15,
    assists: 25,
    yellowCards: 6,
    redCards: 0,
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600',
    joinDate: '2019-07-01',
    previousClub: 'Tigania United',
    height: '174cm',
    weight: '70kg',
  },
  {
    id: '6',
    name: 'Michael Muriuki',
    position: 'Forward',
    jerseyNumber: 9,
    age: 23,
    nationality: 'Kenya',
    biography: 'Prolific striker with excellent finishing ability. Top scorer for two consecutive seasons.',
    appearances: 78,
    goals: 45,
    assists: 12,
    yellowCards: 5,
    redCards: 0,
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600',
    joinDate: '2021-01-05',
    height: '180cm',
    weight: '76kg',
  },
  {
    id: '7',
    name: 'Francis Kamau',
    position: 'Forward',
    jerseyNumber: 11,
    age: 22,
    nationality: 'Kenya',
    biography: 'Fast winger with excellent dribbling skills and crossing ability.',
    appearances: 65,
    goals: 18,
    assists: 15,
    yellowCards: 4,
    redCards: 0,
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=600',
    joinDate: '2022-02-14',
    height: '172cm',
    weight: '68kg',
  },
  {
    id: '8',
    name: 'Peter Njuguna',
    position: 'Defender',
    jerseyNumber: 3,
    age: 29,
    nationality: 'Kenya',
    biography: 'Experienced full-back with strong defensive skills and attacking contributions.',
    appearances: 102,
    goals: 6,
    assists: 14,
    yellowCards: 18,
    redCards: 1,
    image: 'https://images.unsplash.com/photo-1557862921-37829c790f19?w=600',
    joinDate: '2019-01-10',
    height: '177cm',
    weight: '74kg',
  },
];

// Mock Matches Data
export const mockMatches: Match[] = [
  {
    id: '1',
    homeTeam: 'Mitunguu United',
    awayTeam: 'Tigania Rangers',
    homeScore: 2,
    awayScore: 1,
    date: '2026-03-08',
    time: '15:00',
    venue: 'Mitunguu Stadium',
    competition: 'Meru County League',
    status: 'completed',
    attendance: 1250,
    referee: 'John Kamau',
    events: [
      { type: 'goal', player: 'Michael Muriuki', minute: 23, team: 'home' },
      { type: 'goal', player: 'Opponent Player', minute: 45, team: 'away' },
      { type: 'goal', player: 'James Kimathi', minute: 78, team: 'home', assistedBy: 'Francis Kamau' },
    ],
  },
  {
    id: '2',
    homeTeam: 'Meru Warriors',
    awayTeam: 'Mitunguu United',
    homeScore: 0,
    awayScore: 3,
    date: '2026-03-01',
    time: '16:00',
    venue: 'Meru Stadium',
    competition: 'Meru County League',
    status: 'completed',
    attendance: 2100,
  },
  {
    id: '3',
    homeTeam: 'Mitunguu United',
    awayTeam: 'Igembe FC',
    date: '2026-03-15',
    time: '15:00',
    venue: 'Mitunguu Stadium',
    competition: 'Meru County League',
    status: 'scheduled',
  },
  {
    id: '4',
    homeTeam: 'Nkubu United',
    awayTeam: 'Mitunguu United',
    date: '2026-03-22',
    time: '14:00',
    venue: 'Nkubu Grounds',
    competition: 'Meru County League',
    status: 'scheduled',
  },
  {
    id: '5',
    homeTeam: 'Mitunguu United',
    awayTeam: 'Chuka FC',
    date: '2026-03-29',
    time: '15:30',
    venue: 'Mitunguu Stadium',
    competition: 'Meru County League',
    status: 'scheduled',
  },
];

// Mock Standings Data
export const mockStandings: StandingsTeam[] = [
  {
    position: 1,
    team: 'Mitunguu United',
    played: 18,
    won: 13,
    drawn: 3,
    lost: 2,
    goalsFor: 42,
    goalsAgainst: 15,
    goalDifference: 27,
    points: 42,
    form: ['W', 'W', 'D', 'W', 'W'],
  },
  {
    position: 2,
    team: 'Tigania Rangers',
    played: 18,
    won: 12,
    drawn: 4,
    lost: 2,
    goalsFor: 38,
    goalsAgainst: 14,
    goalDifference: 24,
    points: 40,
    form: ['W', 'D', 'W', 'W', 'L'],
  },
  {
    position: 3,
    team: 'Meru Warriors',
    played: 18,
    won: 11,
    drawn: 3,
    lost: 4,
    goalsFor: 35,
    goalsAgainst: 20,
    goalDifference: 15,
    points: 36,
    form: ['L', 'W', 'W', 'D', 'W'],
  },
  {
    position: 4,
    team: 'Igembe FC',
    played: 18,
    won: 9,
    drawn: 5,
    lost: 4,
    goalsFor: 28,
    goalsAgainst: 22,
    goalDifference: 6,
    points: 32,
    form: ['D', 'W', 'L', 'D', 'W'],
  },
  {
    position: 5,
    team: 'Nkubu United',
    played: 18,
    won: 8,
    drawn: 4,
    lost: 6,
    goalsFor: 25,
    goalsAgainst: 24,
    goalDifference: 1,
    points: 28,
    form: ['L', 'D', 'W', 'W', 'L'],
  },
  {
    position: 6,
    team: 'Chuka FC',
    played: 18,
    won: 5,
    drawn: 6,
    lost: 7,
    goalsFor: 22,
    goalsAgainst: 28,
    goalDifference: -6,
    points: 21,
    form: ['D', 'L', 'D', 'W', 'L'],
  },
];

// Mock News Data
export const mockNews: NewsArticle[] = [
  {
    id: '1',
    title: 'Mitunguu United Clinches Top Spot with Victory Over Tigania Rangers',
    excerpt: 'A thrilling 2-1 victory against our rivals secures MTG United the top position in the league standings.',
    content: `Mitunguu United delivered a commanding performance against Tigania Rangers, securing a crucial 2-1 victory at home. Michael Muriuki opened the scoring in the 23rd minute with a brilliant header from a James Kimathi corner kick.

Tigania Rangers equalized just before halftime, but the team showed resilience in the second half. The winning goal came in the 78th minute when James Kimathi finished a beautiful team move, assisted by Francis Kamau's precise cross.

Captain Patrick Kariuki praised the team's determination: "This was a huge win for us. The boys showed great character, especially after conceding. We're focused on maintaining this position and bringing the championship to Mitunguu."

The victory extends Mitunguu United's unbeaten run to seven matches and cements their position at the top of the Meru County League table.`,
    image: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=800',
    category: 'Match Report',
    publishedDate: '2026-03-09',
    author: 'Sports Desk',
    tags: ['match report', 'league', 'victory'],
  },
  {
    id: '2',
    title: 'Youth Academy Produces Three New Stars for First Team',
    excerpt: 'The club\'s youth development program continues to bear fruit with three academy graduates joining the senior squad.',
    content: `Mitunguu United FC has announced the promotion of three talented youngsters from the youth academy to the first team. The trio - goalkeeper Simon Muthomi (19), midfielder Eric Gitonga (18), and forward Anthony Mwangi (17) - have impressed coaches during training sessions and friendly matches.

Youth Academy Director Joseph Kariuki commented: "This is what our academy is all about - developing local talent who understand the values of Mitunguu United. These boys have shown exceptional skill and dedication."

The promotions align with the club's long-term strategy to build a sustainable team rooted in the local community while maintaining competitive standards.`,
    image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=800',
    category: 'Youth Academy',
    publishedDate: '2026-03-12',
    author: 'Admin Team',
    tags: ['youth academy', 'development', 'transfers'],
  },
  {
    id: '3',
    title: 'Community Outreach: Club Visits Local Schools',
    excerpt: 'Players and staff spent the day inspiring young students and promoting sports education in Mitunguu.',
    content: `In a heartwarming community initiative, Mitunguu United players visited three local schools to promote sports participation and education. Team captain Patrick Kariuki and star striker Michael Muriuki led the outreach program.

The players conducted football clinics, shared motivational stories, and donated sports equipment to the schools. The initiative is part of the club's commitment to giving back to the Mitunguu community.

"Football gave us opportunities, and we want to inspire the next generation," said Michael Muriuki. "Education and sports go hand in hand in building a better future."`,
    image: 'https://images.unsplash.com/photo-1529465230221-a0d10e46fcbb?w=800',
    category: 'Community',
    publishedDate: '2026-03-10',
    author: 'Community Desk',
    tags: ['community', 'outreach', 'schools'],
  },
];

// Mock Tournaments Data
export const mockTournaments: Tournament[] = [
  {
    id: '1',
    name: 'Betika Cup 2026',
    type: 'Knockout Tournament',
    organizer: 'Betika',
    startDate: '2026-04-05',
    endDate: '2026-04-20',
    venue: 'Various Venues',
    description: 'Annual sponsored tournament featuring top teams from Meru County competing for the prestigious Betika Cup trophy.',
    status: 'upcoming',
    matches: [
      {
        id: 't1',
        homeTeam: 'Mitunguu United',
        awayTeam: 'Chuka FC',
        date: '2026-04-05',
        time: '14:00',
        venue: 'Mitunguu Stadium',
        competition: 'Betika Cup - Quarter Final',
        status: 'scheduled',
      },
    ],
  },
  {
    id: '2',
    name: 'Meru Unity Cup',
    type: 'Invitational',
    organizer: 'Meru County Sports Federation',
    startDate: '2026-05-10',
    endDate: '2026-05-12',
    venue: 'Meru Stadium',
    description: 'A special three-day tournament celebrating unity and sportsmanship among Meru County teams.',
    status: 'upcoming',
    matches: [],
  },
];

// Mock Media Gallery
export const mockMedia: MediaItem[] = [
  {
    id: '1',
    type: 'photo',
    title: 'Victory Celebration vs Tigania Rangers',
    thumbnail: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=600',
    url: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=1200',
    category: 'Match Day',
    date: '2026-03-08',
  },
  {
    id: '2',
    type: 'photo',
    title: 'Pre-Season Training Camp',
    thumbnail: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=600',
    url: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=1200',
    category: 'Training',
    date: '2026-02-15',
  },
  {
    id: '3',
    type: 'photo',
    title: 'Community Outreach Event',
    thumbnail: 'https://images.unsplash.com/photo-1529465230221-a0d10e46fcbb?w=600',
    url: 'https://images.unsplash.com/photo-1529465230221-a0d10e46fcbb?w=1200',
    category: 'Community',
    date: '2026-03-10',
  },
  {
    id: '4',
    type: 'photo',
    title: 'Team Photo 2026 Season',
    thumbnail: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=600',
    url: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=1200',
    category: 'Team',
    date: '2026-01-20',
  },
];

// Mock Sponsors Data
export const mockSponsors: Sponsor[] = [
  {
    id: '1',
    name: 'Betika',
    logo: 'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=400',
    category: 'title',
    description: 'Our proud title sponsor supporting grassroots football development.',
  },
  {
    id: '2',
    name: 'SportWear Kenya',
    logo: 'https://images.unsplash.com/photo-1556906781-9a412961c28c?w=400',
    category: 'main',
    description: 'Official kit and equipment supplier.',
  },
  {
    id: '3',
    name: 'Meru Dairy',
    logo: 'https://images.unsplash.com/photo-1628088062854-d1870b4553da?w=400',
    category: 'official',
    description: 'Nutrition and wellness partner.',
  },
];

// Mock Shop Products
export const mockProducts: Product[] = [
  {
    id: '1',
    name: 'MTG United Home Jersey 2026',
    description: 'Official home kit featuring the club\'s iconic blue and gold colors.',
    price: 2500,
    image: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=600',
    category: 'Jerseys',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    inStock: true,
  },
  {
    id: '2',
    name: 'MTG United Scarf',
    description: 'Show your support with the official club scarf.',
    price: 500,
    image: 'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=600',
    category: 'Accessories',
    inStock: true,
  },
  {
    id: '3',
    name: 'MTG United Cap',
    description: 'Stylish cap with embroidered club logo.',
    price: 800,
    image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=600',
    category: 'Accessories',
    sizes: ['One Size'],
    inStock: true,
  },
  {
    id: '4',
    name: 'Training Kit',
    description: 'Professional training gear worn by the team.',
    price: 3500,
    image: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?w=600',
    category: 'Training',
    sizes: ['S', 'M', 'L', 'XL'],
    inStock: false,
  },
];
