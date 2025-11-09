document.addEventListener('DOMContentLoaded', () => {
  const projectList = document.getElementById('project-list');

  const projects = [
    {
      title: 'Home Automation System (IoT + Web)',
      desc: 'Built a gas leakage detection system using NodeMCU and sensors. Integrated real-time alerts for safety monitoring.',
      link: 'https://github.com/alexalpha2027'
    },
    {
      title: 'Instasmart Application (Full Stack)',
      desc: 'Java-based web app using JSP, Servlets, and MySQL. Implemented login, post, and comment modules similar to Instagram.',
      link: 'https://github.com/alexalpha2027'
    }
  ];

  projects.forEach(project => {
    const card = document.createElement('div');
    card.classList.add('project-card');

    card.innerHTML = `
      <h3>${project.title}</h3>
      <p>${project.desc}</p>
      <a href="${project.link}" target="_blank">View Project</a>
    `;

    projectList.appendChild(card);
  });

  const navLinks = document.querySelectorAll('.nav-links a');
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href').substring(1);
      const target = document.getElementById(targetId);
      window.scrollTo({
        top: target.offsetTop - 50,
        behavior: 'smooth'
      });
    });
  });

  const heroText = document.querySelector('.hero p');
  const text = 'Web Developer | AI & IoT Enthusiast';
  heroText.textContent = '';
  let index = 0;

  function typeEffect() {
    if (index < text.length) {
      heroText.textContent += text.charAt(index);
      index++;
      setTimeout(typeEffect, 70);
    }
  }
  typeEffect();
});