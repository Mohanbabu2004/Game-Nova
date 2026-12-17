/* =========================================================
   Game Nova - Game Catalog, Categories, News & Storage API
   ========================================================= */

const GAME_NOVA_CATEGORIES = [
  { id: 'Action', name: 'Action Games', icon: '⚡', desc: 'Fast-paced reflex challenges' },
  { id: 'Adventure', name: 'Adventure Games', icon: '🗺️', desc: 'Explore & escape cyber realms' },
  { id: 'Racing', name: 'Racing Games', icon: '🏎️', desc: 'High-speed neon highway runs' },
  { id: 'Shooting', name: 'Shooting Games', icon: '🚀', desc: 'Space & arena combat action' },
  { id: 'Puzzle', name: 'Puzzle Games', icon: '🧩', desc: 'Mind-bending arcade logic' },
  { id: 'Sports', name: 'Sports Games', icon: '⚽', desc: 'Competitive cyber sports' },
  { id: 'Strategy', name: 'Strategy Games', icon: '♟️', desc: 'Tactical number & grid mastery' },
  { id: 'Multiplayer', name: 'Multiplayer Games', icon: '🎮', desc: 'Challenge a friend or AI' }
];

const GAME_NOVA_CATALOG = [
  {
    id: 'neon-snake',
    title: 'Neon Snake',
    category: 'Puzzle',
    rating: 4.9,
    plays: 18420,
    featured: true,
    trending: true,
    thumbnail: 'assets/images/snake-nova.svg',
    playUrl: 'games/snake.html',
    difficulty: 'Medium',
    releaseYear: 2026,
    controls: 'Arrow Keys / WASD or On-Screen D-Pad',
    description: 'Guide the glowing cyber serpent, collect energy orbs, and avoid colliding with walls or your own tail.',
    fullDescription: 'Neon Snake reimagines the timeless arcade classic inside a high-contrast cyberpunk grid. Each energy core boosts your score and speed. Supports keyboard controls and mobile touch buttons.'
  },
  {
    id: 'cyber-tic-tac-toe',
    title: 'Cyber Tic-Tac-Toe',
    category: 'Multiplayer',
    rating: 4.8,
    plays: 15290,
    featured: true,
    trending: true,
    thumbnail: 'assets/images/tic-tac-toe.svg',
    playUrl: 'games/tic-tac-toe.html',
    difficulty: 'Adaptive',
    releaseYear: 2026,
    controls: 'Mouse Click or Touch',
    description: 'Play local 2-player duels or test your tactics against the smart Nova AI bot.',
    fullDescription: 'A sleek tactical arena supporting both Local 2-Player Multiplayer and Single-Player vs Smart AI. Track match win streaks and outmaneuver your opponent on the neon board.'
  },
  {
    id: 'memory-matrix',
    title: 'Memory Matrix',
    category: 'Puzzle',
    rating: 4.7,
    plays: 12110,
    featured: true,
    trending: false,
    thumbnail: 'assets/images/memory-matrix.svg',
    playUrl: 'games/memory-game.html',
    difficulty: 'Easy - Hard',
    releaseYear: 2026,
    controls: 'Mouse Click or Touch Cards',
    description: 'Flip neon cipher cards, match all pairs in minimal moves, and beat the clock.',
    fullDescription: 'Sharpen your pattern recall in Memory Matrix. Match all cybernetic symbol pairs with the fewest flips and fastest completion time to earn top leaderboard points.'
  },
  {
    id: 'star-blaster',
    title: 'Star Blaster',
    category: 'Shooting',
    rating: 4.9,
    plays: 21340,
    featured: false,
    trending: true,
    thumbnail: 'assets/images/star-blaster.svg',
    playUrl: 'games/star-blaster.html',
    difficulty: 'Hard',
    releaseYear: 2026,
    controls: 'Left/Right Arrows or A/D + Space (Auto/Manual Fire) & Touch',
    description: 'Pilot your Nova starfighter, blast waves of alien drones, and dodge incoming meteors.',
    fullDescription: 'Defend the outer sector in Star Blaster! Pilot a twin-laser interceptor across waves of hostile drones. Rack up combos and survive as wave speeds escalate.'
  },
  {
    id: 'neon-turbo-racer',
    title: 'Neon Turbo Racer',
    category: 'Racing',
    rating: 4.8,
    plays: 16890,
    featured: false,
    trending: true,
    thumbnail: 'assets/images/neon-racer.svg',
    playUrl: 'games/neon-racer.html',
    difficulty: 'Medium',
    releaseYear: 2026,
    controls: 'Left/Right Arrows or A/D + On-Screen Steering',
    description: 'Weave through synthwave traffic at hyper-speed and collect nitro cores.',
    fullDescription: 'Hit the infinite neon highway in Neon Turbo Racer. Dodge oncoming cyber-vehicles across three lanes, grab glowing nitro cells, and push your distance score to the limit.'
  },
  {
    id: 'cyber-reflex-strike',
    title: 'Cyber Reflex Strike',
    category: 'Action',
    rating: 4.6,
    plays: 10940,
    featured: false,
    trending: false,
    thumbnail: 'assets/images/cyber-strike.svg',
    playUrl: 'games/cyber-strike.html',
    difficulty: 'Fast',
    releaseYear: 2026,
    controls: 'Mouse Click or Tap Targets Before Timer Expires',
    description: 'Test your precision and reaction speed by hitting glowing targets before they vanish.',
    fullDescription: 'Built for competitive reflex training, Cyber Reflex Strike challenges you to strike shifting neon targets within 30 seconds while maintaining combo multipliers.'
  },
  {
    id: 'nova-dungeon-quest',
    title: 'Nova Dungeon Quest',
    category: 'Adventure',
    rating: 4.7,
    plays: 9850,
    featured: false,
    trending: false,
    thumbnail: 'assets/images/dungeon-quest.svg',
    playUrl: 'games/dungeon-quest.html',
    difficulty: 'Medium',
    releaseYear: 2026,
    controls: 'Arrow Keys / WASD or On-Screen Pad',
    description: 'Navigate laser-guarded vaults, collect energy crystals, and unlock the exit portal.',
    fullDescription: 'Explore multi-stage cyber vaults in Nova Dungeon Quest. Outsmart patrolling sentinel drones, collect every data crystal, and reach the extraction portal safely.'
  },
  {
    id: 'cyber-penalty-pro',
    title: 'Cyber Penalty Pro',
    category: 'Sports',
    rating: 4.6,
    plays: 11400,
    featured: false,
    trending: false,
    thumbnail: 'assets/images/penalty-arena.svg',
    playUrl: 'games/penalty-arena.html',
    difficulty: 'Medium',
    releaseYear: 2026,
    controls: 'Click or Tap Goal Zone to Shoot',
    description: 'Outsmart the holographic goalkeeper in a 5-round neon stadium shootout.',
    fullDescription: 'Step up to the holographic penalty spot! Pick your corner, curve past the reactive cyber keeper, and win the 5-kick championship series.'
  },
  {
    id: 'nova-2048',
    title: 'Nova 2048 Tactical',
    category: 'Strategy',
    rating: 4.8,
    plays: 14600,
    featured: false,
    trending: true,
    thumbnail: 'assets/images/nova-2048.svg',
    playUrl: 'games/nova-2048.html',
    difficulty: 'Strategic',
    releaseYear: 2026,
    controls: 'Arrow Keys / WASD or Swipe/Buttons',
    description: 'Merge matching cyber power cells strategically to reach the legendary 2048 core.',
    fullDescription: 'Every slide moves all tiles simultaneously on the 4x4 tactical grid. Plan merges carefully to build the 2048 core without locking the board.'
  }
];

const GAME_NOVA_NEWS = [
  {
    id: 'news-1',
    date: 'December 2026',
    title: 'Game Nova Winter Esports Cup Announced',
    summary: 'Compete across Star Blaster, Neon Snake, and Neon Turbo Racer to claim the Season 1 Cyber Crown on the global leaderboard.',
    image: 'assets/images/news-1.svg'
  },
  {
    id: 'news-2',
    date: 'December 2026',
    title: 'HTML5 Arcade Engine 2.0 Goes Live',
    summary: 'All 9 browser games now feature responsive touch controls, zero-latency input handling, and automatic high-score syncing.',
    image: 'assets/images/news-2.svg'
  },
  {
    id: 'news-3',
    date: 'December 2026',
    title: 'Season Leaderboard & Profile Tracking',
    summary: 'Create your demo player profile to track favorite titles, recently played history, and personal bests directly in your browser.',
    image: 'assets/images/news-3.svg'
  }
];

const DEFAULT_LEADERBOARD = [
  { player: 'NovaAce', gameId: 'star-blaster', gameTitle: 'Star Blaster', score: 2450, date: '2026-12-15' },
  { player: 'CyberValkyrie', gameId: 'neon-racer', gameTitle: 'Neon Turbo Racer', score: 1980, date: '2026-12-16' },
  { player: 'PixelPhantom', gameId: 'neon-snake', gameTitle: 'Neon Snake', score: 420, date: '2026-12-14' },
  { player: 'QuantumRex', gameId: 'nova-2048', gameTitle: 'Nova 2048 Tactical', score: 4096, date: '2026-12-15' },
  { player: 'ZeroCool99', gameId: 'cyber-reflex-strike', gameTitle: 'Cyber Reflex Strike', score: 340, date: '2026-12-13' },
  { player: 'NeonPulse', gameId: 'memory-matrix', gameTitle: 'Memory Matrix', score: 920, date: '2026-12-12' },
  { player: 'StrikerX', gameId: 'cyber-penalty-pro', gameTitle: 'Cyber Penalty Pro', score: 500, date: '2026-12-11' }
];

/* ---------------------------------------------------------
   LocalStorage Helper API
   --------------------------------------------------------- */
const NovaStorage = {
  KEYS: {
    FAVORITES: 'gn_favorites',
    RECENT: 'gn_recent',
    USER: 'gn_current_user',
    USERS: 'gn_users_db',
    LEADERBOARD: 'gn_leaderboard',
    NEWSLETTER: 'gn_newsletter'
  },

  read(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  },

  write(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      // Storage quota or privacy mode fallback
    }
  },

  getFavorites() {
    return this.read(this.KEYS.FAVORITES, []);
  },

  toggleFavorite(gameId) {
    const favs = this.getFavorites();
    const index = favs.indexOf(gameId);
    let added = false;
    if (index === -1) {
      favs.push(gameId);
      added = true;
    } else {
      favs.splice(index, 1);
    }
    this.write(this.KEYS.FAVORITES, favs);
    return added;
  },

  isFavorite(gameId) {
    return this.getFavorites().includes(gameId);
  },

  getRecent() {
    return this.read(this.KEYS.RECENT, []);
  },

  addRecent(gameId) {
    let recent = this.getRecent().filter(id => id !== gameId);
    recent.unshift(gameId);
    if (recent.length > 6) recent = recent.slice(0, 6);
    this.write(this.KEYS.RECENT, recent);
  },

  getCurrentUser() {
    return this.read(this.KEYS.USER, null);
  },

  setCurrentUser(user) {
    this.write(this.KEYS.USER, user);
  },

  logout() {
    localStorage.removeItem(this.KEYS.USER);
  },

  getUsers() {
    return this.read(this.KEYS.USERS, []);
  },

  registerUser(newUser) {
    const users = this.getUsers();
    if (users.some(u => u.email.toLowerCase() === newUser.email.toLowerCase())) {
      return { ok: false, message: 'An account with this email already exists.' };
    }
    users.push(newUser);
    this.write(this.KEYS.USERS, users);
    const safeUser = { name: newUser.name, username: newUser.username, email: newUser.email, joined: newUser.joined };
    this.setCurrentUser(safeUser);
    return { ok: true, user: safeUser };
  },

  loginUser(email, password) {
    const users = this.getUsers();
    const found = users.find(
      u => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );
    if (!found) {
      return { ok: false, message: 'Invalid email or password.' };
    }
    const safeUser = { name: found.name, username: found.username, email: found.email, joined: found.joined };
    this.setCurrentUser(safeUser);
    return { ok: true, user: safeUser };
  },

  getLeaderboard() {
    const saved = this.read(this.KEYS.LEADERBOARD, null);
    if (!saved || !Array.isArray(saved) || saved.length === 0) {
      this.write(this.KEYS.LEADERBOARD, DEFAULT_LEADERBOARD);
      return [...DEFAULT_LEADERBOARD];
    }
    return saved;
  },

  recordScore(gameId, score) {
    const numericScore = Number(score);
    if (!Number.isFinite(numericScore) || numericScore <= 0) return;

    const game = GAME_NOVA_CATALOG.find(g => g.id === gameId);
    const user = this.getCurrentUser();
    const playerName = user ? user.username : 'GuestPlayer';
    const board = this.getLeaderboard();

    const existing = board.find(
      entry => entry.player === playerName && entry.gameId === gameId
    );
    const today = new Date().toISOString().slice(0, 10);

    if (existing) {
      if (numericScore > existing.score) {
        existing.score = numericScore;
        existing.date = today;
      }
    } else {
      board.push({
        player: playerName,
        gameId: gameId,
        gameTitle: game ? game.title : gameId,
        score: numericScore,
        date: today
      });
    }

    board.sort((a, b) => b.score - a.score);
    this.write(this.KEYS.LEADERBOARD, board.slice(0, 50));
  }
};
