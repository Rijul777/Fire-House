document.addEventListener('DOMContentLoaded', function () {
  const personalTrainingText = document.querySelector('.personal-training-text');
  const personalTrainingImage = document.querySelector('.personal-training-image');

  function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
      rect.top <= (window.innerHeight || document.documentElement.clientHeight) &&
      rect.bottom >= 0
    );
  }

  function checkAnimation() {
    if (isInViewport(personalTrainingText)) {
      personalTrainingText.classList.add('animate-slideInFromRight');
    } else {
      personalTrainingText.classList.remove('animate-slideInFromRight');
    }
    if (isInViewport(personalTrainingImage)) {
      personalTrainingImage.classList.add('animate-slideInFromLeft');
    } else {
      personalTrainingImage.classList.remove('animate-slideInFromLeft');
    }
  }

  window.addEventListener('scroll', checkAnimation);
  checkAnimation(); // Initial check
});
