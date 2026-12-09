// script.js
document.addEventListener("DOMContentLoaded", () => {
  /* ==================== DATOS FICTICIOS Y ESTADO INICIAL ==================== */
  const REFERENCE_TODAY = "2026-12-09";

  const DEFAULT_PROFILE = {
    name: "Valeria Mendoza",
    career: "Sistemas e Informática",
    stage: "Estudiante / Recién egresado",
    expYears: 1,
    modality: "Híbrido",
    salaryExpectation: 1800,
    skills: ["SQL", "Python", "Excel", "Prototipado UX", "Git"],
    interests: ["Analítica de Datos", "Producto Digital", "Desarrollo Web"]
  };

  // Vacantes S1: Estudiantes y recién egresados (incluye una vencida para validar prevención de errores)
  const JOBS_S1 = [
    {
      id: "s1-1",
      title: "Practicante de Analítica de Datos",
      company: "DataAndes Soluciones",
      career: "Sistemas e Informática",
      modality: "Híbrido",
      experience: "Prácticas preprofesionales",
      salary: "$750 / mes",
      deadline: "2026-12-28",
      location: "Lima / Híbrido",
      summary: "Apoyo en limpieza de bases de datos, tableros operativos y reportes semanales.",
      requirements: ["SQL", "Excel", "Python"]
    },
    {
      id: "s1-2",
      title: "Asistente Junior de Diseño UX/UI",
      company: "Estudio Kuntur Digital",
      career: "Diseño y UX",
      modality: "Remoto",
      experience: "Sin experiencia",
      salary: "$850 / mes",
      deadline: "2026-12-22",
      location: "100% Remoto",
      summary: "Creación de wireframes, pruebas de usabilidad con usuarios y mantenimiento de sistema de diseño.",
      requirements: ["Prototipado UX", "Investigación de usuarios"]
    },
    {
      id: "s1-3",
      title: "Trainee de Operaciones y Procesos",
      company: "Grupo Logístico Pacífico",
      career: "Administración y Negocios",
      modality: "Presencial",
      experience: "Hasta 1 año",
      salary: "$950 / mes",
      deadline: "2026-12-30",
      location: "Callao / Presencial",
      summary: "Seguimiento de indicadores KPI, mejora continua y coordinación con proveedores.",
      requirements: ["Excel", "Gestión de procesos"]
    },
    {
      id: "s1-4",
      title: "Desarrollador Web Junior (Convocatoria Cerrada)",
      company: "NubeSur Tech",
      career: "Sistemas e Informática",
      modality: "Remoto",
      experience: "Sin experiencia",
      salary: "$1,000 / mes",
      deadline: "2026-11-30",
      location: "Remoto",
      summary: "Mantenimiento de interfaces web accesibles en HTML, CSS y JavaScript.",
      requirements: ["HTML/CSS", "Git"]
    }
  ];

  // Vacantes S2: Profesionales con experiencia
  const JOBS_S2 = [
    {
      id: "s2-1",
      title: "Especialista de Producto y UX Research",
      company: "Fintech Horizonte",
      salaryNum: 2800,
      salaryLabel: "$2,800 / mes",
      modality: "Híbrido",
      experience: "2-3 años",
      minExp: 2,
      location: "San Isidro (2 días/semana)",
      benefits: "Seguro EPS 100%, bono anual, presupuesto educativo $500",
      growth: "Línea de carrera a Product Manager en 18 meses",
      deadline: "2026-12-29",
      requirements: ["Prototipado UX", "SQL", "Investigación de usuarios"]
    },
    {
      id: "s2-2",
      title: "Ingeniero de Datos Semi-Senior",
      company: "CloudMetric Latam",
      salaryNum: 3600,
      salaryLabel: "$3,600 / mes",
      modality: "Remoto",
      experience: "3-5 años",
      minExp: 3,
      location: "Remoto (Latam)",
      benefits: "Horario flexible, bono conectividad, 20 días libres adicionales",
      growth: "Certificaciones Cloud cubiertas y liderazgo técnico",
      deadline: "2027-01-10",
      requirements: ["Python", "SQL", "ETL Cloud"]
    },
    {
      id: "s2-3",
      title: "Arquitecto de Soluciones Digitales",
      company: "Banca Innova",
      salaryNum: 4500,
      salaryLabel: "$4,500 / mes",
      modality: "Híbrido",
      experience: "5+ años",
      minExp: 5,
      location: "Miraflores (3 días/semana)",
      benefits: "EPS familiar, utilidades, fondo de retiro corporativo",
      growth: "Gerencia de Arquitectura Empresarial",
      deadline: "2027-01-15",
      requirements: ["Arquitectura Cloud", "Python", "Seguridad de Datos"]
    },
    {
      id: "s2-4",
      title: "Analista Senior de Inteligencia Comercial",
      company: "Retail Andino",
      salaryNum: 2400,
      salaryLabel: "$2,400 / mes",
      modality: "Presencial",
      experience: "2-3 años",
      minExp: 2,
      location: "Surco",
      benefits: "Alimentación cubierta, seguro oncológico, descuentos corporativos",
      growth: "Jefatura de Planeamiento Comercial",
      deadline: "2026-12-26",
      requirements: ["SQL", "Excel", "Power BI"]
    }
  ];

  // Sectores y capacitación S3
  const SECTORS_S3 = {
    "Análisis de Datos e IA": {
      description: "Transformación de datos en decisiones estratégicas mediante estadística, SQL, Python y modelos predictivos.",
      requiredSkills: ["SQL", "Python", "Estadística Aplicada", "Visualización de Datos", "Storytelling con Datos"],
      resources: [
        {
          type: "Curso",
          title: "Fundamentos de SQL y Python para Análisis",
          provider: "Academia Abierta Tech",
          duration: "4 semanas · 6h/sem",
          skillCovered: "SQL y Python"
        },
        {
          type: "Certificación",
          title: "Certificación Profesional en Analítica de Negocios",
          provider: "Instituto de Datos Latam",
          duration: "6 semanas · Proyecto real",
          skillCovered: "Visualización de Datos"
        },
        {
          type: "Mentoría",
          title: "Mentoría 1 a 1: De perfil generalista a Data Analyst",
          provider: "Red de Mentores Conecta",
          duration: "4 sesiones quincenales",
          skillCovered: "Storytelling con Datos"
        }
      ]
    },
    "Diseño UX/UI y Producto Digital": {
      description: "Diseño de experiencias digitales accesibles, centradas en las personas y validadas con investigación.",
      requiredSkills: ["Prototipado UX", "Investigación de usuarios", "Accesibilidad Web", "Arquitectura de Información", "Pruebas de Usabilidad"],
      resources: [
        {
          type: "Curso",
          title: "Diseño Centrado en el Usuario y Accesibilidad WCAG",
          provider: "Escuela UX Inclusiva",
          duration: "5 semanas · 5h/sem",
          skillCovered: "Accesibilidad Web"
        },
        {
          type: "Certificación",
          title: "Especialista en UX Research y Testing",
          provider: "UX Alliance",
          duration: "6 semanas · Caso práctico",
          skillCovered: "Pruebas de Usabilidad"
        },
        {
          type: "Mentoría",
          title: "Revisión de Portafolio UX con Product Designers",
          provider: "Comunidad Diseño Activo",
          duration: "3 sesiones personalizadas",
          skillCovered: "Arquitectura de Información"
        }
      ]
    },
    "Ciberseguridad y Cloud": {
      description: "Protección de infraestructuras digitales, gestión de identidades y despliegue seguro en la nube.",
      requiredSkills: ["Redes y Protocolos", "Linux Básico", "Seguridad Cloud", "Gestión de Riesgos", "Python"],
      resources: [
        {
          type: "Curso",
          title: "Introducción a Redes, Linux y Defensa Cibernética",
          provider: "CyberLatam Lab",
          duration: "5 semanas · 7h/sem",
          skillCovered: "Redes y Protocolos"
        },
        {
          type: "Certificación",
          title: "Cloud Security Practitioner",
          provider: "Cloud Open Institute",
          duration: "8 semanas · Examen oficial",
          skillCovered: "Seguridad Cloud"
        },
        {
          type: "Mentoría",
          title: "Ruta de transición a Analista SOC Junior",
          provider: "Mentores SecOps",
          duration: "4 sesiones prácticas",
          skillCovered: "Gestión de Riesgos"
        }
      ]
    }
  };

  /* ==================== ESTADO DE APLICACIÓN (PERSISTENTE EN LOCALSTORAGE) ==================== */
  const STORAGE_KEY = "conecta_empleo_state_v1";

  function loadState() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      // Fallback silencioso si el navegador bloquea storage
    }
    return {
      profile: { ...DEFAULT_PROFILE },
      savedJobs: [
        { jobId: "s1-1", reminderDate: "2026-12-20" }
      ],
      appliedJobs: [
        { jobId: "s1-3", appliedAt: "2026-12-05", status: "En revisión curricular" }
      ],
      s2CompareIds: ["s2-1", "s2-2"],
      s2VerifyJobId: "s2-1",
      s3Skills: [...DEFAULT_PROFILE.skills],
      s3Sector: "Análisis de Datos e IA",
      s3Plan: [
        { id: "p-1", title: "Completar taller práctico de SQL intermedio", type: "Curso", done: true },
        { id: "p-2", title: "Construir tablero de métricas con datos públicos", type: "Práctica", done: false }
      ],
      aiFeedback: { s1: null, s2: null, s3: null }
    };
  }

  let state = loadState();
  let s1Page = 0;
  let s2Page = 0;
  let pendingApplicationJob = null;

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Ignorar si no hay almacenamiento disponible
    }
  }

  /* ==================== UTILIDADES UI Y ACCESIBILIDAD ==================== */
  function showToast(message) {
    const region = document.getElementById("toast-region");
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    region.appendChild(toast);
    setTimeout(() => {
      toast.remove();
    }, 3800);
  }

  function isExpired(deadlineStr) {
    return deadlineStr < REFERENCE_TODAY;
  }

  function escapeHTML(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }

  function allJobs() {
    return [...JOBS_S1, ...JOBS_S2];
  }

  function findJobById(id) {
    return allJobs().find((j) => j.id === id);
  }

  function isJobApplied(jobId) {
    return state.appliedJobs.some((item) => item.jobId === jobId);
  }

  function isJobSaved(jobId) {
    return state.savedJobs.some((item) => item.jobId === jobId);
  }

  /* ==================== NAVEGACIÓN ENTRE MÓDULOS ==================== */
  const navButtons = document.querySelectorAll(".nav-link");
  const views = document.querySelectorAll(".module-view");

  function navigateTo(moduleId) {
    views.forEach((view) => {
      const isTarget = view.id === `view-${moduleId}`;
      view.classList.toggle("active", isTarget);
      view.hidden = !isTarget;
    });

    navButtons.forEach((btn) => {
      const isTarget = btn.dataset.target === moduleId;
      btn.classList.toggle("active", isTarget);
      if (isTarget) {
        btn.setAttribute("aria-current", "page");
      } else {
        btn.removeAttribute("aria-current");
      }
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  navButtons.forEach((btn) => {
    btn.addEventListener("click", () => navigateTo(btn.dataset.target));
  });

  document.querySelectorAll("[data-nav]").forEach((btn) => {
    btn.addEventListener("click", () => navigateTo(btn.dataset.nav));
  });

  /* ==================== MODAL DE AUTORIZACIÓN Y CONFIRMACIÓN ==================== */
  const modalBackdrop = document.getElementById("confirm-modal");
  const modalJobInfo = document.getElementById("modal-job-info");
  const modalProfilePreview = document.getElementById("modal-profile-preview");
  const modalAuthCheck = document.getElementById("modal-auth-check");
  const modalErrorMsg = document.getElementById("modal-error-msg");

  function openApplicationModal(jobId) {
    const job = findJobById(jobId);
    if (!job) return;

    // Prevención de errores: duplicados o vencidos
    if (isExpired(job.deadline)) {
      showToast("Convocatoria vencida: ya no admite postulaciones.");
      return;
    }
    if (isJobApplied(job.id)) {
      showToast("Ya registraste una postulación para esta vacante.");
      return;
    }

    pendingApplicationJob = job;
    modalJobInfo.textContent = `Vacante: ${job.title} en ${job.company}`;
    modalProfilePreview.innerHTML = `
      <strong>Datos a compartir desde tu Perfil:</strong><br>
      • Postulante: ${escapeHTML(state.profile.name)} (${escapeHTML(state.profile.career)})<br>
      • Experiencia: ${state.profile.expYears} año(s) · Modalidad preferida: ${escapeHTML(state.profile.modality)}<br>
      • Competencias: ${escapeHTML(state.profile.skills.join(", "))}
    `;
    modalAuthCheck.checked = false;
    modalErrorMsg.hidden = true;
    modalBackdrop.hidden = false;
    modalAuthCheck.focus();
  }

  function closeApplicationModal() {
    modalBackdrop.hidden = true;
    pendingApplicationJob = null;
  }

  document.getElementById("modal-close-x").addEventListener("click", closeApplicationModal);
  document.getElementById("modal-cancel-btn").addEventListener("click", closeApplicationModal);

  document.getElementById("modal-confirm-btn").addEventListener("click", () => {
    if (!modalAuthCheck.checked) {
      modalErrorMsg.hidden = false;
      modalAuthCheck.focus();
      return;
    }
    if (!pendingApplicationJob) return;

    state.appliedJobs.unshift({
      jobId: pendingApplicationJob.id,
      appliedAt: REFERENCE_TODAY,
      status: "Enviada · En espera de revisión"
    });
    saveState();

    const confirmedTitle = pendingApplicationJob.title;
    closeApplicationModal();
    renderS1();
    renderS2();
    showToast(`Postulación enviada con éxito a "${confirmedTitle}".`);
  });

  /* ==================== MÓDULO S1: PRIMER EMPLEO ==================== */
  function getFilteredJobsS1() {
    const query = document.getElementById("s1-search").value.trim().toLowerCase();
    const career = document.getElementById("s1-career").value;
    const modality = document.getElementById("s1-modality").value;
    const exp = document.getElementById("s1-exp").value;

    return JOBS_S1.filter((job) => {
      const matchQuery =
        !query ||
        job.title.toLowerCase().includes(query) ||
        job.company.toLowerCase().includes(query) ||
        job.summary.toLowerCase().includes(query);
      const matchCareer = career === "todas" || job.career === career;
      const matchModality = modality === "todas" || job.modality === modality;
      const matchExp = exp === "todas" || job.experience === exp;
      return matchQuery && matchCareer && matchModality && matchExp;
    });
  }

  function renderS1() {
    const filtered = getFilteredJobsS1();
    const countLabel = document.getElementById("s1-results-count");
    countLabel.textContent = `${filtered.length} vacante(s) encontrada(s)`;

    // Paginación de 2 tarjetas por vista para respetar diseño exacto
    const totalPages = Math.max(1, Math.ceil(filtered.length / 2));
    if (s1Page >= totalPages) s1Page = 0;

    const visibleJobs = filtered.slice(s1Page * 2, s1Page * 2 + 2);
    const grid = document.getElementById("s1-jobs-grid");
    const pagination = document.getElementById("s1-pagination");

    if (filtered.length > 2) {
      pagination.innerHTML = `
        <button type="button" class="btn btn-outline btn-sm" id="s1-prev" ${s1Page === 0 ? "disabled" : ""}>Anterior</button>
        <span class="hint-text">Página ${s1Page + 1} de ${totalPages}</span>
        <button type="button" class="btn btn-outline btn-sm" id="s1-next" ${s1Page >= totalPages - 1 ? "disabled" : ""}>Siguiente</button>
      `;
      document.getElementById("s1-prev")?.addEventListener("click", () => {
        s1Page--;
        renderS1();
      });
      document.getElementById("s1-next")?.addEventListener("click", () => {
        s1Page++;
        renderS1();
      });
    } else {
      pagination.innerHTML = "";
    }

    if (visibleJobs.length === 0) {
      grid.innerHTML = `<div class="card"><p>No hay vacantes que coincidan con tus filtros actuales. Prueba ampliar la búsqueda.</p></div>`;
    } else {
      grid.innerHTML = visibleJobs
        .map((job) => {
          const expired = isExpired(job.deadline);
          const applied = isJobApplied(job.id);
          const saved = isJobSaved(job.id);

          return `
            <article class="card job-card">
              <div>
                <div class="job-header">
                  <div>
                    <h3>${escapeHTML(job.title)}</h3>
                    <div class="job-company">${escapeHTML(job.company)} · ${escapeHTML(job.career)}</div>
                  </div>
                  <span class="pill ${expired ? "pill-expired" : "pill-active"}">
                    ${expired ? "Vencida" : "Vigente"}
                  </span>
                </div>

                <div class="job-meta">
                  <span class="pill pill-salary">${escapeHTML(job.salary)}</span>
                  <span class="pill">${escapeHTML(job.modality)}</span>
                  <span class="pill">${escapeHTML(job.experience)}</span>
                  <span class="pill">Límite: ${escapeHTML(job.deadline)}</span>
                </div>

                <div id="details-${job.id}" class="job-details-drawer" hidden>
                  <p><strong>Descripción:</strong> ${escapeHTML(job.summary)}</p>
                  <p><strong>Requisitos clave:</strong> ${escapeHTML(job.requirements.join(", "))}</p>
                </div>
              </div>

              <div class="job-card-actions">
                <button type="button" class="btn btn-outline btn-sm" data-toggle-details="details-${job.id}" aria-expanded="false">
                  Ver detalles
                </button>
                <button type="button" class="btn btn-secondary btn-sm" data-save-job="${job.id}" ${saved ? "disabled" : ""}>
                  ${saved ? "Guardada" : "Guardar"}
                </button>
                <button type="button" class="btn btn-primary btn-sm" data-apply-job="${job.id}" ${expired || applied ? "disabled" : ""}>
                  ${applied ? "Postulado" : expired ? "Plazo vencido" : "Postular"}
                </button>
              </div>
            </article>
          `;
        })
        .join("");
    }

    bindJobCardButtons(grid);
    renderS1Panels();
    renderAIS1();
  }

  function renderS1Panels() {
    const savedList = document.getElementById("s1-saved-list");
    const appliedList = document.getElementById("s1-applied-list");
    document.getElementById("s1-saved-count").textContent = state.savedJobs.length;
    document.getElementById("s1-applied-count").textContent = state.appliedJobs.length;

    if (state.savedJobs.length === 0) {
      savedList.innerHTML = `<p class="hint-text">Aún no has guardado oportunidades. Usa el botón "Guardar" para activar recordatorios.</p>`;
    } else {
      savedList.innerHTML = state.savedJobs
        .map((item) => {
          const job = findJobById(item.jobId);
          if (!job) return "";
          return `
            <div class="saved-item">
              <div class="saved-item-top">
                <strong>${escapeHTML(job.title)}</strong>
                <button type="button" class="btn btn-text btn-sm" data-remove-saved="${job.id}" aria-label="Quitar ${escapeHTML(job.title)}">Quitar</button>
              </div>
              <div class="hint-text">${escapeHTML(job.company)} · Cierre: ${job.deadline}</div>
              <div class="reminder-row">
                <label for="rem-${job.id}">Recordatorio:</label>
                <input type="date" id="rem-${job.id}" value="${item.reminderDate}" data-reminder-job="${job.id}">
              </div>
            </div>
          `;
        })
        .join("");
    }

    if (state.appliedJobs.length === 0) {
      appliedList.innerHTML = `<p class="hint-text">No tienes postulaciones activas todavía.</p>`;
    } else {
      appliedList.innerHTML = state.appliedJobs
        .map((item) => {
          const job = findJobById(item.jobId);
          if (!job) return "";
          return `
            <div class="applied-item">
              <div class="applied-item-top">
                <strong>${escapeHTML(job.title)}</strong>
                <span class="state-badge">${escapeHTML(item.status)}</span>
              </div>
              <div class="hint-text">${escapeHTML(job.company)} · Postulado el ${item.appliedAt}</div>
            </div>
          `;
        })
        .join("");
    }

    savedList.querySelectorAll("[data-remove-saved]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.removeSaved;
        state.savedJobs = state.savedJobs.filter((s) => s.jobId !== id);
        saveState();
        renderS1();
        showToast("Oportunidad eliminada de guardados.");
      });
    });

    savedList.querySelectorAll("[data-reminder-job]").forEach((input) => {
      input.addEventListener("change", () => {
        const id = input.dataset.reminderJob;
        const target = state.savedJobs.find((s) => s.jobId === id);
        if (target) {
          target.reminderDate = input.value;
          saveState();
          showToast(`Recordatorio actualizado para el ${input.value}.`);
        }
      });
    });
  }

  function bindJobCardButtons(container) {
    container.querySelectorAll("[data-toggle-details]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const drawer = document.getElementById(btn.dataset.toggleDetails);
        const isHidden = drawer.hidden;
        drawer.hidden = !isHidden;
        btn.setAttribute("aria-expanded", String(isHidden));
        btn.textContent = isHidden ? "Ocultar detalles" : "Ver detalles";
      });
    });

    container.querySelectorAll("[data-save-job]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const jobId = btn.dataset.saveJob;
        if (!isJobSaved(jobId)) {
          state.savedJobs.unshift({ jobId, reminderDate: "2026-12-18" });
          saveState();
          renderS1();
          showToast("Vacante guardada con recordatorio sugerido.");
        }
      });
    });

    container.querySelectorAll("[data-apply-job]").forEach((btn) => {
      btn.addEventListener("click", () => openApplicationModal(btn.dataset.applyJob));
    });
  }

  // Eventos filtros S1
  ["s1-search", "s1-career", "s1-modality", "s1-exp"].forEach((id) => {
    document.getElementById(id).addEventListener("input", () => {
      s1Page = 0;
      renderS1();
    });
  });

  document.getElementById("s1-reset-filters").addEventListener("click", () => {
    document.getElementById("s1-search").value = "";
    document.getElementById("s1-career").value = "todas";
    document.getElementById("s1-modality").value = "todas";
    document.getElementById("s1-exp").value = "todas";
    s1Page = 0;
    renderS1();
  });

  /* ==================== MÓDULO S2: CRECIMIENTO ==================== */
  function getFilteredJobsS2() {
    const query = document.getElementById("s2-search").value.trim().toLowerCase();
    const minSalary = Number(document.getElementById("s2-salary").value);
    const modality = document.getElementById("s2-modality").value;
    const exp = document.getElementById("s2-exp").value;

    return JOBS_S2.filter((job) => {
      const matchQuery =
        !query ||
        job.title.toLowerCase().includes(query) ||
        job.company.toLowerCase().includes(query) ||
        job.requirements.some((r) => r.toLowerCase().includes(query));
      const matchSalary = job.salaryNum >= minSalary;
      const matchModality = modality === "todas" || job.modality === modality;
      const matchExp = exp === "todas" || job.experience === exp;
      return matchQuery && matchSalary && matchModality && matchExp;
    });
  }

  function renderS2() {
    const filtered = getFilteredJobsS2();
    document.getElementById("s2-results-count").textContent = `${filtered.length} oportunidad(es) encontrada(s)`;

    const totalPages = Math.max(1, Math.ceil(filtered.length / 2));
    if (s2Page >= totalPages) s2Page = 0;
    const visibleJobs = filtered.slice(s2Page * 2, s2Page * 2 + 2);

    const grid = document.getElementById("s2-jobs-grid");
    const pagination = document.getElementById("s2-pagination");

    if (filtered.length > 2) {
      pagination.innerHTML = `
        <button type="button" class="btn btn-outline btn-sm" id="s2-prev" ${s2Page === 0 ? "disabled" : ""}>Anterior</button>
        <span class="hint-text">Página ${s2Page + 1} de ${totalPages}</span>
        <button type="button" class="btn btn-outline btn-sm" id="s2-next" ${s2Page >= totalPages - 1 ? "disabled" : ""}>Siguiente</button>
      `;
      document.getElementById("s2-prev")?.addEventListener("click", () => {
        s2Page--;
        renderS2();
      });
      document.getElementById("s2-next")?.addEventListener("click", () => {
        s2Page++;
        renderS2();
      });
    } else {
      pagination.innerHTML = "";
    }

    if (visibleJobs.length === 0) {
      grid.innerHTML = `<div class="card"><p>No hay puestos con esos criterios salariales o de modalidad.</p></div>`;
    } else {
      grid.innerHTML = visibleJobs
        .map((job) => {
          const isCompared = state.s2CompareIds.includes(job.id);
          const applied = isJobApplied(job.id);
          return `
            <article class="card job-card">
              <div>
                <div class="job-header">
                  <div>
                    <h3>${escapeHTML(job.title)}</h3>
                    <div class="job-company">${escapeHTML(job.company)}</div>
                  </div>
                  <span class="pill pill-salary">${escapeHTML(job.salaryLabel)}</span>
                </div>

                <div class="job-meta">
                  <span class="pill">${escapeHTML(job.modality)}</span>
                  <span class="pill">Exp: ${escapeHTML(job.experience)}</span>
                  <span class="pill">${escapeHTML(job.location)}</span>
                </div>

                <div id="details-${job.id}" class="job-details-drawer" hidden>
                  <p><strong>Beneficios:</strong> ${escapeHTML(job.benefits)}</p>
                  <p><strong>Proyección:</strong> ${escapeHTML(job.growth)}</p>
                  <p><strong>Requisitos:</strong> ${escapeHTML(job.requirements.join(", "))}</p>
                </div>
              </div>

              <div class="job-card-actions">
                <button type="button" class="btn btn-outline btn-sm" data-toggle-details="details-${job.id}" aria-expanded="false">
                  Ver detalles
                </button>
                <button type="button" class="btn ${isCompared ? "btn-secondary" : "btn-outline"} btn-sm" data-compare-job="${job.id}">
                  ${isCompared ? "En comparativa" : "Comparar"}
                </button>
                <button type="button" class="btn btn-primary btn-sm" data-apply-job="${job.id}" ${applied ? "disabled" : ""}>
                  ${applied ? "Postulado" : "Postular"}
                </button>
              </div>
            </article>
          `;
        })
        .join("");
    }

    bindJobCardButtons(grid);

    grid.querySelectorAll("[data-compare-job]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.compareJob;
        if (state.s2CompareIds.includes(id)) {
          if (state.s2CompareIds.length > 1) {
            state.s2CompareIds = state.s2CompareIds.filter((item) => item !== id);
          } else {
            showToast("Mantén al menos una vacante en la tabla comparativa.");
            return;
          }
        } else {
          if (state.s2CompareIds.length >= 2) {
            state.s2CompareIds.shift();
          }
          state.s2CompareIds.push(id);
        }
        saveState();
        renderS2();
        showToast("Tabla comparativa actualizada.");
      });
    });

    renderS2ComparisonTable();
    renderS2Verification();
    renderAIS2();
  }

  function renderS2ComparisonTable() {
    const jobA = JOBS_S2.find((j) => j.id === state.s2CompareIds[0]) || JOBS_S2[0];
    const jobB = JOBS_S2.find((j) => j.id === state.s2CompareIds[1]) || JOBS_S2[1];

    document.getElementById("comp-col-1").textContent = `${jobA.title} (${jobA.company})`;
    document.getElementById("comp-col-2").textContent = `${jobB.title} (${jobB.company})`;

    const rows = [
      { label: "Salario mensual", a: jobA.salaryLabel, b: jobB.salaryLabel },
      { label: "Modalidad", a: jobA.modality, b: jobB.modality },
      { label: "Ubicación", a: jobA.location, b: jobB.location },
      { label: "Beneficios", a: jobA.benefits, b: jobB.benefits },
      { label: "Crecimiento", a: jobA.growth, b: jobB.growth }
    ];

    document.getElementById("s2-compare-tbody").innerHTML = rows
      .map(
        (r) => `
        <tr>
          <th scope="row">${escapeHTML(r.label)}</th>
          <td>${escapeHTML(r.a)}</td>
          <td>${escapeHTML(r.b)}</td>
        </tr>
      `
      )
      .join("");
  }

  function renderS2Verification() {
    const select = document.getElementById("s2-verify-select");
    select.innerHTML = JOBS_S2.map(
      (j) => `<option value="${j.id}" ${j.id === state.s2VerifyJobId ? "selected" : ""}>${escapeHTML(j.title)} - ${escapeHTML(j.company)}</option>`
    ).join("");

    const targetJob = JOBS_S2.find((j) => j.id === state.s2VerifyJobId) || JOBS_S2[0];
    const userSkillsLower = state.profile.skills.map((s) => s.toLowerCase());
    const expOk = Number(state.profile.expYears) >= targetJob.minExp;

    const reqHtml = targetJob.requirements
      .map((req) => {
        const hasSkill = userSkillsLower.includes(req.toLowerCase());
        return `<li class="req-item ${hasSkill ? "req-ok" : "req-missing"}">
          ${hasSkill ? "✓ Cumples:" : "⚠ Pendiente:"} ${escapeHTML(req)}
        </li>`;
      })
      .join("");

    document.getElementById("s2-verify-output").innerHTML = `
      <div>
        <strong>Resultado para ${escapeHTML(state.profile.name)}:</strong>
        <span class="pill ${expOk ? "pill-active" : "pill-expired"}">
          ${expOk ? `✓ Experiencia suficiente (${state.profile.expYears} vs ${targetJob.minExp} años)` : `⚠ Requiere ${targetJob.minExp} años (tienes ${state.profile.expYears})`}
        </span>
      </div>
      <ul class="req-list">${reqHtml}</ul>
    `;
  }

  document.getElementById("s2-verify-select").addEventListener("change", (e) => {
    state.s2VerifyJobId = e.target.value;
    saveState();
    renderS2Verification();
  });

  document.getElementById("s2-clear-compare").addEventListener("click", () => {
    state.s2CompareIds = ["s2-1", "s2-2"];
    saveState();
    renderS2();
  });

  ["s2-search", "s2-salary", "s2-modality", "s2-exp"].forEach((id) => {
    document.getElementById(id).addEventListener("input", () => {
      s2Page = 0;
      renderS2();
    });
  });

  document.getElementById("s2-reset-filters").addEventListener("click", () => {
    document.getElementById("s2-search").value = "";
    document.getElementById("s2-salary").value = "0";
    document.getElementById("s2-modality").value = "todas";
    document.getElementById("s2-exp").value = "todas";
    s2Page = 0;
    renderS2();
  });

  /* ==================== MÓDULO S3: RECONVERSIÓN ==================== */
  function renderS3() {
    const sectorSelect = document.getElementById("s3-sector-select");
    sectorSelect.value = state.s3Sector;
    const sectorData = SECTORS_S3[state.s3Sector];
    document.getElementById("s3-sector-desc").textContent = sectorData.description;

    // Chips editables de habilidades
    const chipsBox = document.getElementById("s3-skills-chips");
    chipsBox.innerHTML = state.s3Skills
      .map(
        (skill, idx) => `
        <span class="skill-chip" role="listitem">
          ${escapeHTML(skill)}
          <button type="button" class="chip-remove" data-remove-skill="${idx}" aria-label="Eliminar habilidad ${escapeHTML(skill)}">×</button>
        </span>
      `
      )
      .join("");

    chipsBox.querySelectorAll("[data-remove-skill]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const index = Number(btn.dataset.removeSkill);
        state.s3Skills.splice(index, 1);
        saveState();
        renderS3();
      });
    });

    // Evaluación con barra de progreso
    const userSkillsLower = state.s3Skills.map((s) => s.toLowerCase());
    const required = sectorData.requiredSkills;
    const matchedCount = required.filter((req) => userSkillsLower.includes(req.toLowerCase())).length;
    const percent = Math.round((matchedCount / required.length) * 100);

    document.getElementById("s3-progress-percent").textContent = `${percent}% compatible (${matchedCount}/${required.length})`;
    document.getElementById("s3-progress-fill").style.width = `${percent}%`;
    document.getElementById("s3-progress-bar-wrap").setAttribute("aria-valuenow", String(percent));

    document.getElementById("s3-competencies-list").innerHTML = required
      .map((req) => {
        const has = userSkillsLower.includes(req.toLowerCase());
        return `
          <div class="comp-status-card ${has ? "comp-has" : "comp-gap"}">
            <span><strong>${escapeHTML(req)}</strong></span>
            <span>${has ? "✓ Adquirida" : "Por desarrollar"}</span>
          </div>
        `;
      })
      .join("");

    // Tres tarjetas de cursos, certificaciones y mentorías
    document.getElementById("s3-resources-grid").innerHTML = sectorData.resources
      .map(
        (res, idx) => `
        <article class="card resource-card">
          <div>
            <div class="card-tag">${escapeHTML(res.type)}</div>
            <h3>${escapeHTML(res.title)}</h3>
            <p class="hint-text">${escapeHTML(res.provider)} · ${escapeHTML(res.duration)}</p>
            <p><strong>Fortalece:</strong> ${escapeHTML(res.skillCovered)}</p>
          </div>
          <button type="button" class="btn btn-outline btn-full" data-add-resource="${idx}">
            Añadir a mi plan formativo
          </button>
        </article>
      `
      )
      .join("");

    document.querySelectorAll("[data-add-resource]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const res = sectorData.resources[Number(btn.dataset.addResource)];
        if (state.s3Plan.some((p) => p.title === res.title)) {
          showToast("Este recurso ya está incluido en tu plan formativo.");
          return;
        }
        state.s3Plan.push({
          id: `p-${Date.now()}`,
          title: res.title,
          type: res.type,
          done: false
        });
        saveState();
        renderS3Plan();
        showToast(`"${res.title}" añadido a tu plan.`);
      });
    });

    renderS3Plan();
    renderAIS3();
  }

  function renderS3Plan() {
    const planList = document.getElementById("s3-plan-list");
    if (state.s3Plan.length === 0) {
      planList.innerHTML = `<li class="hint-text">Tu plan formativo está vacío. Agrega cursos desde las tarjetas o crea tus propias metas.</li>`;
      return;
    }

    planList.innerHTML = state.s3Plan
      .map(
        (item) => `
        <li class="plan-item ${item.done ? "completed" : ""}">
          <div class="plan-left">
            <input type="checkbox" id="chk-${item.id}" ${item.done ? "checked" : ""} data-toggle-plan="${item.id}">
            <label for="chk-${item.id}" class="plan-title">
              <span class="pill">${escapeHTML(item.type)}</span> ${escapeHTML(item.title)}
            </label>
          </div>
          <button type="button" class="btn btn-text btn-sm" data-delete-plan="${item.id}" aria-label="Eliminar actividad">Eliminar</button>
        </li>
      `
      )
      .join("");

    planList.querySelectorAll("[data-toggle-plan]").forEach((chk) => {
      chk.addEventListener("change", () => {
        const target = state.s3Plan.find((p) => p.id === chk.dataset.togglePlan);
        if (target) {
          target.done = chk.checked;
          saveState();
          renderS3Plan();
        }
      });
    });

    planList.querySelectorAll("[data-delete-plan]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.s3Plan = state.s3Plan.filter((p) => p.id !== btn.dataset.deletePlan);
        saveState();
        renderS3Plan();
      });
    });
  }

  document.getElementById("s3-add-skill-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const input = document.getElementById("s3-new-skill");
    const val = input.value.trim();
    if (!val) return;
    if (!state.s3Skills.some((s) => s.toLowerCase() === val.toLowerCase())) {
      state.s3Skills.push(val);
      saveState();
      renderS3();
      showToast(`Habilidad "${val}" agregada.`);
    }
    input.value = "";
  });

  document.getElementById("s3-sector-select").addEventListener("change", (e) => {
    state.s3Sector = e.target.value;
    saveState();
    renderS3();
  });

  document.getElementById("s3-plan-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const input = document.getElementById("s3-plan-input");
    const typeSelect = document.getElementById("s3-plan-type");
    const title = input.value.trim();
    if (!title) return;
    state.s3Plan.push({
      id: `p-${Date.now()}`,
      title,
      type: typeSelect.value,
      done: false
    });
    saveState();
    input.value = "";
    renderS3Plan();
    showToast("Actividad añadida a tu plan formativo.");
  });

  /* ==================== MÓDULOS DE IA EXPLICABLE Y CONTROLABLES ==================== */
  function setupAIManualToggle(checkboxId, contentId) {
    const chk = document.getElementById(checkboxId);
    const content = document.getElementById(contentId);
    chk.addEventListener("change", () => {
      content.hidden = chk.checked;
      showToast(chk.checked ? "Modo manual activado: sugerencias IA ocultas." : "Sugerencias IA activadas.");
    });
  }

  setupAIManualToggle("s1-ai-manual", "s1-ai-content");
  setupAIManualToggle("s2-ai-manual", "s2-ai-content");
  setupAIManualToggle("s3-ai-manual", "s3-ai-content");

  // IA S1
  function initAICriteriaInputs() {
    document.getElementById("s1-ai-formation").value = state.profile.career;
    document.getElementById("s1-ai-interests").value = state.profile.interests.join(", ");
    document.getElementById("s2-ai-exp").value = state.profile.expYears;
    document.getElementById("s2-ai-salary").value = state.profile.salaryExpectation;
    document.getElementById("s2-ai-modality").value = state.profile.modality;
  }

  function renderAIS1() {
    const formation = document.getElementById("s1-ai-formation").value.trim() || state.profile.career;
    const interestsRaw = document.getElementById("s1-ai-interests").value.trim() || state.profile.interests.join(", ");

    const activeJobs = JOBS_S1.filter((j) => !isExpired(j.deadline));
    const recommended =
      activeJobs.find((j) => j.career.toLowerCase().includes(formation.toLowerCase())) || activeJobs[0];

    const box = document.getElementById("s1-ai-recommendation");
    if (state.aiFeedback.s1 === "rejected") {
      box.innerHTML = `
        <p><strong>Sugerencia descartada por el usuario.</strong> Puedes modificar los criterios superiores o explorar el listado manualmente.</p>
        <button type="button" class="btn btn-outline btn-sm" id="s1-ai-restore">Volver a ver sugerencia</button>
      `;
      document.getElementById("s1-ai-restore").addEventListener("click", () => {
        state.aiFeedback.s1 = null;
        renderAIS1();
      });
      return;
    }

    box.innerHTML = `
      <div><strong>Vacante sugerida:</strong> ${escapeHTML(recommended.title)} en ${escapeHTML(recommended.company)} (${escapeHTML(recommended.salary)})</div>
      <div class="ai-explanation">
        <strong>¿Por qué esta recomendación?</strong> Coincide con tu formación en <em>${escapeHTML(formation)}</em>, se alinea con tus intereses (<em>${escapeHTML(interestsRaw)}</em>) y su fecha límite (${recommended.deadline}) sigue vigente.
      </div>
      <div class="ai-actions">
        <button type="button" class="btn btn-primary btn-sm" id="s1-ai-accept">Aceptar y guardar oportunidad</button>
        <button type="button" class="btn btn-outline btn-sm" id="s1-ai-reject">Rechazar sugerencia</button>
      </div>
    `;

    document.getElementById("s1-ai-accept").addEventListener("click", () => {
      if (!isJobSaved(recommended.id)) {
        state.savedJobs.unshift({ jobId: recommended.id, reminderDate: "2026-12-19" });
        saveState();
        renderS1Panels();
      }
      showToast(`Sugerencia aceptada: "${recommended.title}" se añadió a tus guardados.`);
    });

    document.getElementById("s1-ai-reject").addEventListener("click", () => {
      state.aiFeedback.s1 = "rejected";
      renderAIS1();
      showToast("Sugerencia rechazada. No se realizó ninguna acción.");
    });
  }

  document.getElementById("s1-ai-criteria-form").addEventListener("submit", (e) => {
    e.preventDefault();
    state.aiFeedback.s1 = null;
    renderAIS1();
    showToast("Recomendación S1 recalculada según tus nuevos criterios.");
  });

  // IA S2
  function renderAIS2() {
    const exp = Number(document.getElementById("s2-ai-exp").value);
    const minSal = Number(document.getElementById("s2-ai-salary").value);
    const mod = document.getElementById("s2-ai-modality").value;

    const recommended =
      JOBS_S2.find((j) => j.modality === mod && j.salaryNum >= minSal) ||
      JOBS_S2.find((j) => j.salaryNum >= minSal) ||
      JOBS_S2[0];

    const box = document.getElementById("s2-ai-recommendation");
    if (state.aiFeedback.s2 === "rejected") {
      box.innerHTML = `
        <p><strong>Sugerencia descartada.</strong> Ajusta expectativa salarial o modalidad para generar otra alternativa.</p>
        <button type="button" class="btn btn-outline btn-sm" id="s2-ai-restore">Mostrar sugerencia nuevamente</button>
      `;
      document.getElementById("s2-ai-restore").addEventListener("click", () => {
        state.aiFeedback.s2 = null;
        renderAIS2();
      });
      return;
    }

    box.innerHTML = `
      <div><strong>Oportunidad recomendada:</strong> ${escapeHTML(recommended.title)} · ${escapeHTML(recommended.salaryLabel)} (${escapeHTML(recommended.modality)})</div>
      <div class="ai-explanation">
        <strong>Explicación de criterios:</strong> Seleccionada considerando tus <em>${exp} año(s)</em> de experiencia, umbral salarial de <em>$${minSal}</em> y preferencia por modalidad <em>${escapeHTML(mod)}</em>.
      </div>
      <div class="ai-actions">
        <button type="button" class="btn btn-primary btn-sm" id="s2-ai-accept">Aceptar y llevar a tabla comparativa</button>
        <button type="button" class="btn btn-outline btn-sm" id="s2-ai-reject">Rechazar sugerencia</button>
      </div>
    `;

    document.getElementById("s2-ai-accept").addEventListener("click", () => {
      if (!state.s2CompareIds.includes(recommended.id)) {
        state.s2CompareIds.shift();
        state.s2CompareIds.push(recommended.id);
      }
      state.s2VerifyJobId = recommended.id;
      saveState();
      renderS2();
      showToast(`"${recommended.title}" cargada en la comparativa y verificación.`);
    });

    document.getElementById("s2-ai-reject").addEventListener("click", () => {
      state.aiFeedback.s2 = "rejected";
      renderAIS2();
      showToast("Sugerencia S2 rechazada.");
    });
  }

  document.getElementById("s2-ai-criteria-form").addEventListener("submit", (e) => {
    e.preventDefault();
    state.aiFeedback.s2 = null;
    renderAIS2();
    showToast("Criterios de crecimiento actualizados.");
  });

  // IA S3
  function renderAIS3() {
    const hours = Number(document.getElementById("s3-ai-hours").value) || 8;
    const priority = document.getElementById("s3-ai-priority").value;
    const userSkillsLower = state.s3Skills.map((s) => s.toLowerCase());

    // Calcular compatibilidad con todos los sectores
    let bestSector = state.s3Sector;
    let bestScore = -1;

    Object.entries(SECTORS_S3).forEach(([sectorName, data]) => {
      const matches = data.requiredSkills.filter((r) => userSkillsLower.includes(r.toLowerCase())).length;
      const bonus = priority === "demanda" && sectorName === "Ciberseguridad y Cloud" ? 1 : 0;
      const score = matches + bonus;
      if (score > bestScore) {
        bestScore = score;
        bestSector = sectorName;
      }
    });

    const targetData = SECTORS_S3[bestSector];
    const missingSkills = targetData.requiredSkills.filter((r) => !userSkillsLower.includes(r.toLowerCase()));
    const suggestedCourse = targetData.resources[0];

    const box = document.getElementById("s3-ai-recommendation");
    if (state.aiFeedback.s3 === "rejected") {
      box.innerHTML = `
        <p><strong>Ruta sugerida descartada.</strong> Mantienes el control total sobre tu sector y plan formativo manual.</p>
        <button type="button" class="btn btn-outline btn-sm" id="s3-ai-restore">Volver a calcular ruta</button>
      `;
      document.getElementById("s3-ai-restore").addEventListener("click", () => {
        state.aiFeedback.s3 = null;
        renderAIS3();
      });
      return;
    }

    box.innerHTML = `
      <div><strong>Sector compatible sugerido:</strong> ${escapeHTML(bestSector)} · <strong>Primer paso:</strong> ${escapeHTML(suggestedCourse.title)}</div>
      <div class="ai-explanation">
        <strong>Explicación:</strong> Con tus habilidades actuales (${escapeHTML(state.s3Skills.slice(0, 4).join(", "))}) y <em>${hours}h/semana</em> disponibles, este sector aprovecha tus fortalezas previas y enfoca tu estudio en cerrar: <em>${escapeHTML(missingSkills.join(", ") || "ninguna brecha crítica")}</em>.
      </div>
      <div class="ai-actions">
        <button type="button" class="btn btn-primary btn-sm" id="s3-ai-accept">Aceptar sector y añadir curso al plan</button>
        <button type="button" class="btn btn-outline btn-sm" id="s3-ai-reject">Rechazar sugerencia</button>
      </div>
    `;

    document.getElementById("s3-ai-accept").addEventListener("click", () => {
      state.s3Sector = bestSector;
      if (!state.s3Plan.some((p) => p.title === suggestedCourse.title)) {
        state.s3Plan.push({
          id: `p-${Date.now()}`,
          title: suggestedCourse.title,
          type: suggestedCourse.type,
          done: false
        });
      }
      saveState();
      renderS3();
      showToast(`Sector "${bestSector}" aplicado y curso añadido al plan.`);
    });

    document.getElementById("s3-ai-reject").addEventListener("click", () => {
      state.aiFeedback.s3 = "rejected";
      renderAIS3();
      showToast("Sugerencia de reconversión rechazada.");
    });
  }

  document.getElementById("s3-ai-criteria-form").addEventListener("submit", (e) => {
    e.preventDefault();
    state.aiFeedback.s3 = null;
    renderAIS3();
    showToast("Ruta de reconversión recalculada.");
  });

  /* ==================== MÓDULO PERFIL ==================== */
  function renderProfileForm() {
    document.getElementById("prof-name").value = state.profile.name;
    document.getElementById("prof-career").value = state.profile.career;
    document.getElementById("prof-stage").value = state.profile.stage;
    document.getElementById("prof-exp").value = state.profile.expYears;
    document.getElementById("prof-modality").value = state.profile.modality;
    document.getElementById("prof-salary").value = state.profile.salaryExpectation;
    document.getElementById("prof-skills").value = state.profile.skills.join(", ");
    document.getElementById("prof-interests").value = state.profile.interests.join(", ");

    document.getElementById("home-profile-summary").textContent =
      `${state.profile.name} · ${state.profile.career} · ${state.profile.expYears} año(s) exp. · ${state.profile.skills.length} competencias`;
  }

  document.getElementById("profile-form").addEventListener("submit", (e) => {
    e.preventDefault();
    state.profile = {
      name: document.getElementById("prof-name").value.trim(),
      career: document.getElementById("prof-career").value,
      stage: document.getElementById("prof-stage").value,
      expYears: Number(document.getElementById("prof-exp").value),
      modality: document.getElementById("prof-modality").value,
      salaryExpectation: Number(document.getElementById("prof-salary").value),
      skills: document
        .getElementById("prof-skills")
        .value.split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      interests: document
        .getElementById("prof-interests")
        .value.split(",")
        .map((s) => s.trim())
        .filter(Boolean)
    };

    // Sincronizar habilidades base con S3 y criterios IA
    state.s3Skills = [...state.profile.skills];
    saveState();
    initAICriteriaInputs();
    renderProfileForm();
    renderS1();
    renderS2();
    renderS3();
    showToast("Perfil actualizado y sincronizado con todos los módulos.");
  });

  document.getElementById("prof-reset-btn").addEventListener("click", () => {
    state.profile = { ...DEFAULT_PROFILE };
    state.s3Skills = [...DEFAULT_PROFILE.skills];
    saveState();
    initAICriteriaInputs();
    renderProfileForm();
    renderS1();
    renderS2();
    renderS3();
    showToast("Datos de perfil restaurados a valores de ejemplo.");
  });

  /* ==================== INICIALIZACIÓN GENERAL ==================== */
  initAICriteriaInputs();
  renderProfileForm();
  renderS1();
  renderS2();
  renderS3();
});