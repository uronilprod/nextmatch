import { fetchEPLTeams, fetchTeamSchedule } from './football-api.js';
import { getLastFinishedMatch, getNextMatch } from './match-utils.js';
import { renderTeams } from './render-teams.js';
import { initCarousel } from './carousel.js';
import { initTeamSearch } from './team-search.js';
import { renderTeamInfo, renderLastMatch, renderNextMatch } from './team-details.js';

const teams = await fetchEPLTeams();

renderTeams(teams, async (team) => {
  const teamSchedule = await fetchTeamSchedule(team.id);
  const lastMatch = getLastFinishedMatch(teamSchedule);
  const nextMatch = getNextMatch(teamSchedule);
  renderTeamInfo(team);
  renderLastMatch(lastMatch, team);
  renderNextMatch(nextMatch, team);
  console.log(lastMatch);
  console.log(nextMatch);
});

const rotateToIndex = initCarousel(teams.length);

initTeamSearch(teams, rotateToIndex);
