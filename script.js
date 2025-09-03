// Fade-in nas seções ao rolar a página
const sections = document.querySelectorAll('section');

function checkSection() {
  const triggerBottom = window.innerHeight / 1.1;

  sections.forEach(section => {
    const sectionTop = section.getBoundingClientRect().top;
    if(sectionTop < triggerBottom) {
      section.classList.add('show');
    }
  });
}

window.addEventListener('scroll', checkSection);
checkSection();
