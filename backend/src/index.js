const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3002;

// Middleware
app.use(cors());
app.use(express.json());

// Données simulées
const matches = [
  {
    id: 1,
    teamHome: 'Blackpool',
    teamAway: 'Burton',
    time: '21:45',
    matchId: '123456',
    league: 'Championship',
    odds: { home: 2.50, draw: 3.25, away: 2.50, over: 1.83, under: 1.83 }
  },
  {
    id: 2,
    teamHome: 'Chelsea',
    teamAway: 'Manchester United',
    time: '20:00',
    matchId: '123457',
    league: 'Premier League',
    odds: { home: 2.10, draw: 3.40, away: 3.20, over: 1.90, under: 1.90 }
  },
  {
    id: 3,
    teamHome: 'Real Madrid',
    teamAway: 'Barcelona',
    time: '21:00',
    matchId: '123458',
    league: 'La Liga',
    odds: { home: 1.85, draw: 3.60, away: 4.00, over: 1.75, under: 2.05 }
  },
  {
    id: 4,
    teamHome: 'PSG',
    teamAway: 'Marseille',
    time: '21:00',
    matchId: '123459',
    league: 'Ligue 1',
    odds: { home: 1.65, draw: 3.80, away: 4.50, over: 1.70, under: 2.10 }
  },
  {
    id: 5,
    teamHome: 'Bayern Munich',
    teamAway: 'Borussia Dortmund',
    time: '20:30',
    matchId: '123460',
    league: 'Bundesliga',
    odds: { home: 1.75, draw: 3.75, away: 4.25, over: 1.80, under: 2.00 }
  },
];

const sports = [
  { id: 1, name: 'Football', icon: '⚽', matchCount: 245 },
  { id: 2, name: 'Basketball', icon: '🏀', matchCount: 42 },
  { id: 3, name: 'Tennis', icon: '🎾', matchCount: 18 },
  { id: 4, name: 'Volleyball', icon: '🏐', matchCount: 12 },
  { id: 5, name: 'Rugby', icon: '🏉', matchCount: 8 },
];

// Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'DYBET API is running' });
});

app.get('/api/matches', (req, res) => {
  const { league, sport } = req.query;
  
  let filteredMatches = matches;
  
  if (league) {
    filteredMatches = filteredMatches.filter(match => 
      match.league.toLowerCase().includes(league.toLowerCase())
    );
  }
  
  res.json({
    success: true,
    count: filteredMatches.length,
    matches: filteredMatches
  });
});

app.get('/api/sports', (req, res) => {
  res.json({
    success: true,
    sports
  });
});

app.get('/api/matches/:id', (req, res) => {
  const matchId = parseInt(req.params.id);
  const match = matches.find(m => m.id === matchId);
  
  if (!match) {
    return res.status(404).json({ success: false, message: 'Match not found' });
  }
  
  res.json({ success: true, match });
});

// Simulation de paris
const bets = [];

app.post('/api/bets', (req, res) => {
  const { selections, stake, userId } = req.body;
  
  if (!selections || !stake) {
    return res.status(400).json({ 
      success: false, 
      message: 'Selections and stake are required' 
    });
  }
  
  const totalOdds = selections.reduce((acc, sel) => acc * sel.odds, 1);
  const potentialWin = stake * totalOdds;
  
  const bet = {
    id: bets.length + 1,
    userId: userId || 'guest',
    selections,
    stake,
    totalOdds,
    potentialWin,
    placedAt: new Date().toISOString(),
    status: 'pending'
  };
  
  bets.push(bet);
  
  res.json({
    success: true,
    message: 'Bet placed successfully',
    bet,
    receipt: `BET-${Date.now()}`
  });
});

app.get('/api/bets/:userId', (req, res) => {
  const { userId } = req.params;
  const userBets = bets.filter(bet => bet.userId === userId);
  
  res.json({
    success: true,
    count: userBets.length,
    bets: userBets
  });
});

// Démarrer le serveur
app.listen(PORT, () => {
  console.log(`🚀 DYBET API running on port ${PORT}`);
  console.log(`📡 Health check: http://localhost:${PORT}/api/health`);
  console.log(`⚽ Matches: http://localhost:${PORT}/api/matches`);
});