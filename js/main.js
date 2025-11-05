// main.js - lógica del portfolio
document.addEventListener('DOMContentLoaded', function () {
  // año en el footer
  document.getElementById('year').textContent = new Date().getFullYear();

  // Datos de proyectos - mantén esto en JSON o en un CMS en produccion
  const projects = [
    {
      id: 'p1',
      title: 'App de tareas',
      description: 'SPA para gestionar tareas con autenticación y local storage.',
      img: 'assets/img/apps.jpg',
      tech: ['HTML', 'CSS', 'JavaScript'],
      live: '#'
    },
    {
      id: 'p2',
      title: 'Landing corporativa',
      description: 'Landing responsiva con optimización SEO y accesibilidad.',
      img: 'assets/img/landing.jpg',
      tech: ['Bootstrap', 'HTML', 'CSS'],
      live: '#'
    },
    {
      id: 'p3',
      title: 'Dashboard admin',
      description: 'Panel administrativo con filtros y gráficas.',
      img: 'assets/img/dashboard.png',
      tech: ['React', 'Chart.js', 'API'],
      live: '#'
    }
  ];

  // Renderiza los proyectos en el grid
  const grid = document.getElementById('projectsGrid');
  projects.forEach(p => {
    const col = document.createElement('div');
    col.className = 'col-md-6 col-lg-4';
    col.innerHTML = `
      <article class="project-card card h-100" tabindex="0" role="button" aria-pressed="false" data-id="${p.id}">
        <img src="${p.img}" class="card-img-top project-img" alt="Imagen del proyecto ${p.title}">
        <div class="card-body">
          <h3 class="h6 card-title">${p.title}</h3>
          <p class="card-text text-muted small">${p.description}</p>
          <div class="mt-2">
            ${p.tech.map(t=>`<span class="badge bg-light border text-muted me-1">${t}</span>`).join(' ')}
          </div>
        </div>
        <div class="card-footer bg-transparent border-0">
          <button class="btn btn-sm btn-outline-primary view-project" data-id="${p.id}">Ver</button>
        </div>
      </article>
    `;
    grid.appendChild(col);
  });

  // Manejar clics en ver proyecto para abrir modal con detalles
  grid.addEventListener('click', function (e) {
    const btn = e.target.closest('.view-project');
    if (!btn) return;
    const id = btn.dataset.id;
    openProjectModal(id, projects);
  });

  // También abrir modal si presionan Enter en la tarjeta (accesibilidad)
  grid.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') {
      const card = e.target.closest('.project-card');
      if (!card) return;
      const id = card.dataset.id;
      openProjectModal(id, projects);
    }
  });

  function openProjectModal(id, projects) {
    const project = projects.find(p => p.id === id);
    if (!project) return;
    document.getElementById('projectModalLabel').textContent = project.title;
    document.getElementById('modalImg').src = project.img;
    document.getElementById('modalImg').alt = `Imagen del proyecto ${project.title}`;
    document.getElementById('modalDesc').textContent = project.description;
    document.getElementById('modalTech').querySelector('span').textContent = project.tech.join(', ');
    const modalLink = document.getElementById('modalLink');
    modalLink.href = project.live || '#';
    // abre modal bootstrap
    const modal = new bootstrap.Modal(document.getElementById('projectModal'));
    modal.show();
  }

  // Formulario de contacto - validación y "envío"
  const form = document.getElementById('contactForm');
  const feedback = document.getElementById('formFeedback');

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    // HTML5 validation
    if (!form.checkValidity()) {
      form.classList.add('was-validated');
      feedback.innerHTML = '<div class="text-danger small">Corrige los errores del formulario.</div>';
      return;
    }
    // Simulación de envío: Aquí integrarías una API (Formspree, Netlify Forms, backend propio)
    const data = new FormData(form);
    const payload = Object.fromEntries(data.entries());
    // En lugar de enviar realmente, mostramos confirmación (por seguridad).
    feedback.innerHTML = '<div class="text-success small">Mensaje enviado. ¡Gracias! (Simulado)</div>';
    form.reset();
    form.classList.remove('was-validated');
    
    console.log('Contacto (simulado):', payload);
  });

});
