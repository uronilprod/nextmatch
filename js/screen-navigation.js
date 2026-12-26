const teamSelectionScreen = document.querySelector('#team-selection-screen');

const teamDetailsScreen = document.querySelector('#team-details-screen');

const backToCarouselButton = document.querySelector('#back-to-carousel');

backToCarouselButton.addEventListener('click', () => {
  changeScreen('team-selection-screen');
});

export function changeScreen(screenId) {
  teamSelectionScreen.classList.remove('active');
  teamDetailsScreen.classList.remove('active');
  const targetScreen = document.getElementById(screenId);
  targetScreen.classList.add('active');
}
