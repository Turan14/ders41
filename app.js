const pics = document.querySelectorAll('.pic');

pics.forEach(pic => {
  pic.addEventListener('mouseenter', () => {
    pic.classList.add('lift');
  });

  pic.addEventListener('mouseleave', () => {
    pic.classList.remove('lift');
  });
});
