import { fetchEPLTeams, fetchTeamSchedule } from './football-api.js';
import { getLastFinishedMatch, getNextMatch } from './match-utils.js';
import { renderTeams } from './render-teams.js';
import { initCarousel } from './carousel.js';
import { initTeamSearch } from './team-search.js';
import { renderTeamInfo, renderLastMatch, renderNextMatch } from './team-details.js';
import { changeScreen } from './screen-navigation.js';

const errorMessage = document.querySelector('#error-message');

const loadingIndicator = document.querySelector('#loading-indicator');

const spinner = document.querySelector('#spinner');

const loadingText = document.querySelector('#loading-text');

loadingIndicator.classList.add('active');
spinner.classList.add('large');

try {
  const teams = await fetchEPLTeams();

  let isLoading = false;

  renderTeams(teams, async (team) => {
    if (isLoading) {
      return;
    }

    isLoading = true;

    errorMessage.classList.remove('active');

    loadingIndicator.classList.add('active');
    loadingText.textContent = 'Loading matches...';

    try {
      const teamSchedule = await fetchTeamSchedule(team.id);

      const lastMatch = getLastFinishedMatch(teamSchedule);

      const nextMatch = getNextMatch(teamSchedule);

      renderTeamInfo(team);
      renderLastMatch(lastMatch, team);
      renderNextMatch(nextMatch, team);
      changeScreen('team-details-screen');
    } catch (error) {
      console.log(error);
      errorMessage.textContent = 'Failed to load matches. Please try again.';
      errorMessage.classList.add('active');
    } finally {
      isLoading = false;
      loadingIndicator.classList.remove('active');
    }
  });

  const rotateToIndex = initCarousel(teams.length);

  initTeamSearch(teams, rotateToIndex);
} catch (error) {
  console.log(error);
  errorMessage.textContent = 'Failed to load teams. Please reload the page.';
  errorMessage.classList.add('active');
} finally {
  loadingIndicator.classList.remove('active');
  spinner.classList.remove('large');
}
