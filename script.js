document.addEventListener('DOMContentLoaded', () => {
  const projectList = document.getElementById('project-list');

  const projects = [
    {
      title: 'Intermediate College Gazipur (ICG)',
      desc: 'Bilingual college platform with admissions, notices, student services, and protected staff workflows. Built with React, Vite, Cloudflare Pages Functions, and D1 (SQLite).',
      link: 'https://icg-website-3w6.pages.dev',
      source: 'https://github.com/anandyadavdev#readme',
      image: 'assets/icg.webp'
    },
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
      ${project.image ? `<img src="${project.image}" alt="Intermediate College Gazipur website preview" width="1440" height="900" loading="lazy" style="width:100%;height:auto;border-radius:6px;margin-bottom:16px">` : ''}
      <h3>${project.title}</h3>
      <p>${project.desc}</p>
      <a href="${project.link}" target="_blank" rel="noopener noreferrer">${project.source ? 'Live Website' : 'View Project'}</a>
      ${project.source ? ` · <a href="${project.source}" target="_blank" rel="noopener noreferrer">GitHub Showcase</a>` : ''}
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