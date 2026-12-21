const teamsContainer = document.querySelector('#teams-container');

const prevButton = document.querySelector('#prev-button');

const nextButton = document.querySelector('#next-button');

export function initCarousel(teamCount) {
  const allCards = document.querySelectorAll('.team-card-button');

  allCards[0].classList.add('active');

  const rotationStep = 360 / teamCount;

  let currentAngle = 0;

  let activeIndex = 0;

  prevButton.addEventListener('click', () => {
    currentAngle += rotationStep;
    activeIndex = updateCarousel(allCards, activeIndex, currentAngle, rotationStep, teamCount);
  });

  nextButton.addEventListener('click', () => {
    currentAngle -= rotationStep;
    activeIndex = updateCarousel(allCards, activeIndex, currentAngle, rotationStep, teamCount);
  });

  return function rotateToIndex(index) {
    currentAngle = -index * rotationStep;
    activeIndex = updateCarousel(allCards, activeIndex, currentAngle, rotationStep, teamCount);
  };
}

function updateTeamsContainerAngle(currentAngle) {
  teamsContainer.style.transform = `translateZ(-1300px) rotateY(${currentAngle}deg)`;
}

function getCardIndex(currentAngle, rotationStep, teamCount) {
  const rawIndex = -currentAngle / rotationStep;
  return ((rawIndex % teamCount) + teamCount) % teamCount;
}

function updateCarousel(allCards, activeIndex, currentAngle, rotationStep, teamCount) {
  updateTeamsContainerAngle(currentAngle);
  allCards[activeIndex].classList.remove('active');
  activeIndex = getCardIndex(currentAngle, rotationStep, teamCount);
  allCards[activeIndex].classList.add('active');

  return activeIndex;
}
