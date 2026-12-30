const teamInfo = document.querySelector('#team-info-container');

const lastMatchCard = document.querySelector('#last-match-card');

const nextMatchCard = document.querySelector('#next-match-card');

const competitionNames = {
  comp_premier_league_eng: 'Premier League',
  comp_premier_league_rus: 'Russian Premier League',
  comp_fa_cup_eng: 'FA Cup',
  comp_uefa_champions_league: 'UEFA Champions League',
};

export function renderTeamInfo(team) {
  teamInfo.innerHTML = '';

  const teamLogo = document.createElement('img');
  teamLogo.src = `./assets/logos/${team.id}.png`;

  const teamName = document.createElement('span');
  teamName.textContent = team.name;

  teamInfo.append(teamLogo, teamName);
}

export function renderLastMatch(lastMatch, team) {
  lastMatchCard.innerHTML = '';

  const lastMatchTitle = document.createElement('h1');
  lastMatchTitle.textContent = 'LAST MATCH';

  if (lastMatch === undefined) {
    const noMatchInfo = document.createElement('span');
    noMatchInfo.textContent = 'No matches played';
    noMatchInfo.classList.add('no-match-info');

    lastMatchCard.append(lastMatchTitle, noMatchInfo);
    return;
  }

  const isHome = lastMatch.homeTeam.id === team.id;
  const teamGoals = isHome ? lastMatch.score.home : lastMatch.score.away;
  const opponentGoals = isHome ? lastMatch.score.away : lastMatch.score.home;
  const date = new Date(lastMatch.kickoffAt);

  const league = document.createElement('span');
  league.classList.add('league-match-info');
  league.textContent = competitionNames[lastMatch.competitionId];

  const matchMeta = document.createElement('div');
  matchMeta.classList.add('match-meta');

  const matchVenue = document.createElement('span');
  matchVenue.classList.add('match-venue');
  matchVenue.textContent = isHome ? 'HOME' : 'AWAY';
  if (!isHome) {
    matchVenue.classList.add('away');
  }

  const matchDate = document.createElement('span');
  matchDate.classList.add('match-date');
  matchDate.textContent = date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  const opponentsDetails = document.createElement('div');
  opponentsDetails.classList.add('opponents-details');

  const homeTeamLogo = document.createElement('img');
  homeTeamLogo.src = `./assets/logos/${lastMatch.homeTeam.id}.png`;

  const homeTeamName = document.createElement('span');
  homeTeamName.textContent = lastMatch.homeTeam.name;

  const homeTeamInfo = document.createElement('div');
  homeTeamInfo.classList.add('home-team-info');
  homeTeamInfo.append(homeTeamLogo, homeTeamName);

  const finalScore = document.createElement('span');
  finalScore.classList.add('match-score');
  finalScore.textContent = `${lastMatch.score.home} : ${lastMatch.score.away}`;

  const awayTeamLogo = document.createElement('img');
  awayTeamLogo.src = `./assets/logos/${lastMatch.awayTeam.id}.png`;

  const awayTeamName = document.createElement('span');
  awayTeamName.textContent = lastMatch.awayTeam.name;

  const awayTeamInfo = document.createElement('div');
  awayTeamInfo.classList.add('away-team-info');
  awayTeamInfo.append(awayTeamLogo, awayTeamName);

  const matchResult = document.createElement('span');
  matchResult.textContent =
    teamGoals === opponentGoals ? 'DRAW' : teamGoals > opponentGoals ? 'VICTORY' : 'DEFEAT';
  matchResult.classList.add('match-result', `${matchResult.textContent.toLowerCase()}`);

  matchMeta.append(matchVenue, matchDate);
  opponentsDetails.append(homeTeamInfo, finalScore, awayTeamInfo);
  lastMatchCard.append(
    lastMatchTitle,
    league,
    matchMeta,
    opponentsDetails,
    document.createElement('hr'),
    matchResult
  );
}

export function renderNextMatch(nextMatch, team) {
  nextMatchCard.innerHTML = '';

  const nextMatchTitle = document.createElement('h1');
  nextMatchTitle.classList.add('nextmatch-title');
  nextMatchTitle.textContent = 'NEXT MATCH';

  if (nextMatch === undefined) {
    const noMatchInfo = document.createElement('span');
    noMatchInfo.textContent = 'TBD';
    noMatchInfo.classList.add('no-match-info');

    nextMatchCard.append(nextMatchTitle, noMatchInfo);
    return;
  }

  const isHome = nextMatch.homeTeam.id === team.id;

  const date = new Date(nextMatch.kickoffAt);

  const league = document.createElement('span');
  league.classList.add('league-match-info');
  league.textContent = competitionNames[nextMatch.competitionId];

  const matchMeta = document.createElement('div');
  matchMeta.classList.add('match-meta');

  const matchVenue = document.createElement('span');
  matchVenue.classList.add('match-venue');
  matchVenue.textContent = isHome ? 'HOME' : 'AWAY';
  if (!isHome) {
    matchVenue.classList.add('away');
  }

  const matchDate = document.createElement('span');
  matchDate.classList.add('match-date');
  matchDate.textContent = date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  const opponentsDetails = document.createElement('div');
  opponentsDetails.classList.add('opponents-details');

  const homeTeamLogo = document.createElement('img');
  homeTeamLogo.src = `./assets/logos/${nextMatch.homeTeam.id}.png`;

  const homeTeamName = document.createElement('span');
  homeTeamName.textContent = nextMatch.homeTeam.name;

  const homeTeamInfo = document.createElement('div');
  homeTeamInfo.classList.add('home-team-info');
  homeTeamInfo.append(homeTeamLogo, homeTeamName);

  const versus = document.createElement('span');
  versus.classList.add('match-versus');
  versus.textContent = 'VS';

  const awayTeamLogo = document.createElement('img');
  awayTeamLogo.src = `./assets/logos/${nextMatch.awayTeam.id}.png`;

  const awayTeamName = document.createElement('span');
  awayTeamName.textContent = nextMatch.awayTeam.name;

  const awayTeamInfo = document.createElement('div');
  awayTeamInfo.classList.add('away-team-info');
  awayTeamInfo.append(awayTeamLogo, awayTeamName);

  const matchTime = document.createElement('span');
  matchTime.classList.add('match-time');
  matchTime.textContent = date.toLocaleTimeString('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
  });

  matchMeta.append(matchVenue, matchDate);
  opponentsDetails.append(homeTeamInfo, versus, awayTeamInfo);
  nextMatchCard.append(
    nextMatchTitle,
    league,
    matchMeta,
    opponentsDetails,
    document.createElement('hr'),
    matchTime
  );
}
