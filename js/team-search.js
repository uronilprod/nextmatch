const input = document.querySelector('#team-search');

const searchSuggestions = document.querySelector('#search-suggestions');

export function initTeamSearch(teams, rotateToIndex) {
  let timerId;
  input.addEventListener('input', () => {
    clearSuggestions();
    clearTimeout(timerId);
    timerId = setTimeout(() => {
      const matches = findMatchingTeams(teams);
      if (matches.length === 1) {
        const teamIndex = matches[0].index;
        rotateToIndex(teamIndex);
      } else if (input.value.trim() !== '') {
        renderSuggestions(matches, rotateToIndex);
      }
    }, 1000);
  });
}

function findMatchingTeams(teams) {
  const inputValue = input.value.toLowerCase().trim();

  if (inputValue === '') {
    return [];
  }
  return teams
    .map((team, index) => ({ name: team.name, index }))
    .filter((team) => {
      const name = team.name.toLowerCase();
      if (inputValue.length <= 2) {
        return name.startsWith(inputValue);
      }
      return (
        name.startsWith(inputValue) || name.split(' ').some((word) => word.startsWith(inputValue))
      );
    });
}

function renderSuggestions(matches, rotateToIndex) {
  if (matches.length === 0) {
    const noSuggestions = document.createElement('span');
    noSuggestions.classList.add('no-suggestions');
    noSuggestions.textContent = 'No suggestions, try another team.';
    searchSuggestions.append(noSuggestions);
    searchSuggestions.classList.add('active');
    return;
  }
  matches.forEach((match) => {
    const teamName = document.createElement('button');
    teamName.classList.add('team-name-suggestion');
    teamName.textContent = match.name;
    searchSuggestions.append(teamName);
    teamName.addEventListener('click', () => {
      input.value = match.name;
      rotateToIndex(match.index);
      clearSuggestions();
    });
  });
  searchSuggestions.classList.add('active');
}

function clearSuggestions() {
  searchSuggestions.classList.remove('active');
  searchSuggestions.innerHTML = '';
}
