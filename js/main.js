import { fetchEPLTeams, fetchTeamSchedule } from './football-api.js';
import { getLastFinishedMatch, getNextMatch } from './match-utils.js';
import { renderTeams } from './render-teams.js';
import { initCarousel } from './carousel.js';
import { initTeamSearch } from './team-search.js';

const teams = await fetchEPLTeams();

renderTeams(teams);

const rotateToIndex = initCarousel(teams.length);

initTeamSearch(teams, rotateToIndex);
