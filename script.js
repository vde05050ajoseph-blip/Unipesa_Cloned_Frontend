const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      // Element is in the viewport -> Animate In
      entry.target.classList.add('show');
    } else {
      // Element left the viewport -> Animate Out
      entry.target.classList.remove('show');
    }
  });
}, {
  threshold: 0.1 // Triggers when 10% of the element is visible
});

// Target all elements with the class and start observing them
const hiddenElements = document.querySelectorAll('.animate-on-scroll');
hiddenElements.forEach((el) => observer.observe(el));
