// Lógica de Interacción del Portal: Mobile Legends Interactive Guide

document.addEventListener("DOMContentLoaded", () => {
  // --- INICIALIZACIÓN DE DATOS ---
  initRoles();
  initHeroes();
  initItems();
  initBattlefieldMap();

  // --- COMPONENTES DE INTERFAZ GENERALES ---
  const navbar = document.getElementById("navbar");
  const menuBtn = document.getElementById("menu-btn");
  const navMenu = document.getElementById("nav-menu");
  const globalSearch = document.getElementById("global-search");

  // Efecto de scroll en barra de navegación
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }

    // Actualizar enlace activo en nav según sección visible
    updateActiveNavLink();
  });

  // Toggle menú móvil
  menuBtn.addEventListener("click", () => {
    navMenu.classList.toggle("active");
    menuBtn.classList.toggle("active");
  });

  // Cerrar menú móvil al hacer clic en un enlace
  document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("active");
      menuBtn.classList.remove("active");
    });
  });

  // --- BUSCADOR GLOBAL ---
  globalSearch.addEventListener("input", (e) => {
    const query = e.target.value.toLowerCase().trim();
    
    // 1. Filtrar héroes
    const heroSearchInput = document.getElementById("hero-search-input");
    heroSearchInput.value = query;
    filterHeroes();

    // 2. Filtrar items
    filterItemsGlobal(query);
  });

  // --- RENDERIZACIÓN DE ROLES ---
  function initRoles() {
    const container = document.getElementById("roles-container");
    if (!container) return;

    container.innerHTML = ROLES_DATA.map(role => `
      <div class="role-card">
        <div class="role-header">
          <div class="role-icon">${role.icon}</div>
          <h3 class="role-name">${role.name}</h3>
        </div>
        <p class="role-desc">${role.description}</p>
        <div class="role-details">
          <div class="role-detail-item">
            <span class="role-detail-label">Línea Sugerida</span>
            <span class="role-detail-value">${role.lane}</span>
          </div>
          <div class="role-detail-item">
            <span class="role-detail-label">Fortalezas</span>
            <span class="role-detail-value">${role.strengths}</span>
          </div>
          <div class="role-detail-item">
            <span class="role-detail-label">Héroes Destacados</span>
            <div class="role-heroes-badges">
              ${role.topHeroes.map(h => `<span class="role-hero-badge">${h}</span>`).join("")}
            </div>
          </div>
        </div>
      </div>
    `).join("");
  }

  // --- RENDERIZACIÓN DE HÉROES ---
  let activeHeroFilter = "all";

  function initHeroes() {
    const container = document.getElementById("heroes-container");
    const searchInput = document.getElementById("hero-search-input");
    const filterTabs = document.querySelectorAll("#hero-filter-tabs .filter-tab");

    if (!container) return;

    // Render inicial de héroes
    renderHeroesList(HEROES_DATA);

    // Evento de búsqueda
    searchInput.addEventListener("input", filterHeroes);

    // Eventos de filtro por tabs
    filterTabs.forEach(tab => {
      tab.addEventListener("click", () => {
        filterTabs.forEach(t => t.classList.remove("active"));
        tab.classList.add("active");
        activeHeroFilter = tab.getAttribute("data-filter");
        filterHeroes();
      });
    });
  }

  function renderHeroesList(heroes) {
    const container = document.getElementById("heroes-container");
    if (heroes.length === 0) {
      container.innerHTML = `
        <div class="no-results">
          <h3>No se encontraron héroes</h3>
          <p>Prueba buscando con otros términos o seleccionando otra categoría.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = heroes.map(hero => {
      const mainRoleClass = hero.role.toLowerCase();
      
      // Fallback para imágenes en caso de que tarden en cargarse
      const heroImg = hero.image;

      return `
        <div class="hero-card" onclick="openHeroModal('${hero.id}')">
          <div class="hero-img-container">
            <span class="hero-badge-role ${mainRoleClass}">${hero.role}</span>
            <img src="${heroImg}" alt="${hero.name}" class="hero-card-img" onerror="this.src='https://placehold.co/300x400/0a1024/00f3ff?text=${hero.name}'">
          </div>
          <div class="hero-card-info">
            <h3 class="hero-card-name">${hero.name}</h3>
            <span class="hero-card-specialty">${hero.specialty}</span>
            
            <div class="hero-card-stats-preview">
              <div class="stat-row-preview">
                <span>Resistencia</span>
                <div class="stat-bar-container">
                  <div class="stat-bar-fill durability" style="width: ${hero.stats.durability * 10}%"></div>
                </div>
              </div>
              <div class="stat-row-preview">
                <span>Ofensiva</span>
                <div class="stat-bar-container">
                  <div class="stat-bar-fill offense" style="width: ${hero.stats.offense * 10}%"></div>
                </div>
              </div>
              <div class="stat-row-preview">
                <span>Control</span>
                <div class="stat-bar-container">
                  <div class="stat-bar-fill control" style="width: ${hero.stats.control * 10}%"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      `;
    }).join("");
  }

  function filterHeroes() {
    const searchInput = document.getElementById("hero-search-input");
    const query = searchInput.value.toLowerCase().trim();

    const filtered = HEROES_DATA.filter(hero => {
      const matchesSearch = hero.name.toLowerCase().includes(query) || 
                            hero.specialty.toLowerCase().includes(query) ||
                            hero.role.toLowerCase().includes(query);
      const matchesTab = activeHeroFilter === "all" || 
                         hero.role === activeHeroFilter || 
                         hero.roleSecondary === activeHeroFilter;

      return matchesSearch && matchesTab;
    });

    renderHeroesList(filtered);
  }

  // --- MODAL DETALLADO DE HÉROE ---
  const heroModal = document.getElementById("hero-modal");
  const modalClose = document.getElementById("modal-close");
  let currentHeroData = null;

  modalClose.addEventListener("click", closeHeroModal);
  
  // Cerrar modal al hacer clic en el fondo
  heroModal.addEventListener("click", (e) => {
    if (e.target === heroModal) {
      closeHeroModal();
    }
  });

  // Manejo de pestañas del modal de héroe
  const modalTabButtons = document.querySelectorAll(".modal-tab-btn");
  modalTabButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      modalTabButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      const targetTab = btn.getAttribute("data-tab");
      document.querySelectorAll(".modal-tab-pane").forEach(pane => {
        pane.classList.remove("active");
      });
      document.getElementById(`pane-${targetTab}`).classList.add("active");
    });
  });

  window.openHeroModal = function(heroId) {
    const hero = HEROES_DATA.find(h => h.id === heroId);
    if (!hero) return;

    currentHeroData = hero;

    // Llenar información básica
    document.getElementById("m-hero-img").src = hero.image;
    document.getElementById("m-hero-img").onerror = function() {
      this.src = `https://placehold.co/200x200/0a1024/00f3ff?text=${hero.name}`;
    };
    document.getElementById("m-hero-name").innerText = hero.name;
    document.getElementById("m-hero-role").innerText = `${hero.role} ${hero.roleSecondary ? `/ ${hero.roleSecondary}` : ""}`;

    // Llenar y animar barras de estadísticas
    animateStatBar("m-stat-durability", hero.stats.durability);
    document.getElementById("m-stat-durability-val").innerText = `${hero.stats.durability}/10`;
    
    animateStatBar("m-stat-offense", hero.stats.offense);
    document.getElementById("m-stat-offense-val").innerText = `${hero.stats.offense}/10`;

    animateStatBar("m-stat-control", hero.stats.control);
    document.getElementById("m-stat-control-val").innerText = `${hero.stats.control}/10`;

    animateStatBar("m-stat-difficulty", hero.stats.difficulty);
    document.getElementById("m-stat-difficulty-val").innerText = `${hero.stats.difficultyLevel || hero.stats.difficulty}/10`;

    // Resetear a pestaña "Habilidades" por defecto al abrir
    modalTabButtons.forEach(b => b.classList.remove("active"));
    modalTabButtons[0].classList.add("active");
    document.querySelectorAll(".modal-tab-pane").forEach(pane => pane.classList.remove("active"));
    document.getElementById("pane-skills").classList.add("active");

    // Llenar habilidades
    initHeroModalSkills(hero);

    // Llenar historia
    document.getElementById("m-hero-lore").innerText = hero.lore;

    // Llenar estrategia y build
    document.getElementById("m-hero-strategy").innerText = hero.strategy;
    
    const buildContainer = document.getElementById("m-hero-build-items");
    buildContainer.innerHTML = hero.build.map(itemName => {
      return `
        <span class="build-item-badge" onclick="showItemFromHeroBuild('${itemName}')">
          ⚔️ ${itemName}
        </span>
      `;
    }).join("");

    // Abrir Modal
    heroModal.classList.add("open");
    document.body.style.overflow = "hidden"; // Desactivar scroll de fondo
  };

  function closeHeroModal() {
    heroModal.classList.remove("open");
    document.body.style.overflow = ""; // Restaurar scroll
    
    // Resetear barras de estadísticas a 0
    document.getElementById("m-stat-durability").style.width = "0%";
    document.getElementById("m-stat-offense").style.width = "0%";
    document.getElementById("m-stat-control").style.width = "0%";
    document.getElementById("m-stat-difficulty").style.width = "0%";
  }

  function animateStatBar(elementId, value) {
    const bar = document.getElementById(elementId);
    setTimeout(() => {
      bar.style.width = `${value * 10}%`;
    }, 150);
  }

  function initHeroModalSkills(hero) {
    const selectorContainer = document.getElementById("skills-selector-container");
    if (!selectorContainer) return;

    // Generar botones de selección de habilidades
    const skillIcons = ["🌀", "1️⃣", "2️⃣", "🔥"]; // Iconos rápidos decorativos
    selectorContainer.innerHTML = hero.skills.map((skill, index) => `
      <div class="skill-selector ${index === 0 ? 'active' : ''}" data-index="${index}" onclick="selectHeroModalSkill(${index})">
        <span class="skill-selector-icon">${skillIcons[index]}</span>
        <span class="skill-selector-label">${skill.type.split(" ")[0]}</span>
      </div>
    `).join("");

    // Mostrar detalles de la pasiva por defecto
    selectHeroModalSkill(0);
  }

  window.selectHeroModalSkill = function(index) {
    if (!currentHeroData || !currentHeroData.skills[index]) return;

    const skill = currentHeroData.skills[index];
    
    // Marcar selector activo
    document.querySelectorAll(".skill-selector").forEach(sel => {
      sel.classList.remove("active");
    });
    const activeSelector = document.querySelector(`.skill-selector[data-index="${index}"]`);
    if (activeSelector) activeSelector.classList.add("active");

    // Llenar panel de detalles
    document.getElementById("m-skill-type").innerText = skill.type;
    document.getElementById("m-skill-name").innerText = skill.name;
    document.getElementById("m-skill-desc").innerText = skill.description;
  };

  // Enlace desde la build recomendada del modal hacia la enciclopedia de items
  window.showItemFromHeroBuild = function(itemName) {
    closeHeroModal();
    
    // Ir a la sección de items
    setTimeout(() => {
      const itemsSection = document.getElementById("items");
      if (itemsSection) {
        itemsSection.scrollIntoView({ behavior: "smooth" });
        
        // Buscar el item y seleccionarlo
        const cleanName = itemName.toLowerCase().trim();
        const itemCard = Array.from(document.querySelectorAll(".item-card")).find(card => {
          return card.querySelector(".item-name").innerText.toLowerCase().trim() === cleanName;
        });

        if (itemCard) {
          itemCard.click();
        }
      }
    }, 400);
  };


  // --- CAMPO DE BATALLA INTERACTIVO (MAPA) ---
  function initBattlefieldMap() {
    const mapPoints = document.querySelectorAll(".svg-map .map-point");
    
    mapPoints.forEach(point => {
      point.addEventListener("click", () => {
        // Quitar estado activo de otros puntos
        mapPoints.forEach(p => p.classList.remove("active"));
        
        // Añadir estado activo a este punto
        point.classList.add("active");
        
        const targetId = point.getAttribute("data-target");
        showBattlefieldObjectiveDetails(targetId);
      });
    });
  }

  function showBattlefieldObjectiveDetails(objectiveId) {
    const obj = BATTLEFIELD_DATA.objectives.find(o => o.id === objectiveId);
    if (!obj) return;

    const placeholder = document.getElementById("map-info-placeholder");
    const content = document.getElementById("map-info-content");

    if (placeholder) placeholder.style.display = "none";
    
    content.innerHTML = `
      <div class="info-header">
        <div class="info-badge-icon">${obj.icon}</div>
        <div class="info-title-area">
          <span class="info-meta-label">Objetivo del Campo</span>
          <h3 class="info-title">${obj.name}</h3>
        </div>
      </div>
      
      <div class="info-meta-row">
        <div class="info-meta-item">
          <div class="info-meta-label">Aparición Inicial</div>
          <div class="info-meta-value">${obj.spawnTime}</div>
        </div>
        <div class="info-meta-item">
          <div class="info-meta-label">Tiempo de Regeneración</div>
          <div class="info-meta-value">${obj.respawnTime}</div>
        </div>
      </div>

      <p class="info-description">${obj.desc}</p>
      
      <div class="info-strategy-box">
        <h4 class="info-strategy-title">
          ⚡ Enfoque Táctico
        </h4>
        <p class="info-strategy-text">${obj.strategy}</p>
      </div>
    `;
    
    content.style.display = "block";
  }


  // --- ENCICLOPEDIA DE ITEMS ---
  let activeItemFilter = "all";
  let activeSelectedItemId = null;

  function initItems() {
    const tabs = document.querySelectorAll("#item-filter-tabs .filter-tab");
    
    // Render inicial
    renderItemsList(ITEMS_DATA);

    // Eventos de tabs
    tabs.forEach(tab => {
      tab.addEventListener("click", () => {
        tabs.forEach(t => t.classList.remove("active"));
        tab.classList.add("active");
        activeItemFilter = tab.getAttribute("data-filter");
        filterItems();
      });
    });
  }

  function renderItemsList(items) {
    const container = document.getElementById("items-container");
    if (!container) return;

    if (items.length === 0) {
      container.innerHTML = `
        <div class="no-results">
          <h3>No se encontraron ítems</h3>
          <p>Prueba con otra categoría de equipamiento.</p>
        </div>
      `;
      return;
    }

    // Iconos de fantasía decorativos para ítems (como emoji)
    const itemIcons = {
      "Filo de la Desesperación": "🗡️",
      "Santo Cristal": "🔮",
      "Escudo de Atenea": "🛡️",
      "Inmortalidad": "🌟",
      "Garras de Haas": "🦅",
      "Varita Brillante": "✨",
      "Dominio del Hielo": "❄️",
      "Hablador del Viento": "⚡"
    };

    container.innerHTML = items.map(item => {
      const icon = itemIcons[item.name] || "📦";
      const isActive = activeSelectedItemId === item.name ? "active" : "";
      
      return `
        <div class="item-card ${isActive}" onclick="selectItemDetail('${item.name}')">
          <div class="item-icon-wrapper">${icon}</div>
          <h4 class="item-name">${item.name}</h4>
          <span class="item-cost">💰 ${item.price}</span>
        </div>
      `;
    }).join("");
  }

  function filterItems() {
    const filtered = ITEMS_DATA.filter(item => {
      return activeItemFilter === "all" || item.category === activeItemFilter;
    });
    renderItemsList(filtered);
  }

  // Filtrado de items disparado desde buscador global
  function filterItemsGlobal(query) {
    const filtered = ITEMS_DATA.filter(item => {
      return item.name.toLowerCase().includes(query) || 
             item.passive.toLowerCase().includes(query) ||
             item.stats.toLowerCase().includes(query);
    });
    renderItemsList(filtered);
  }

  window.selectItemDetail = function(itemName) {
    const item = ITEMS_DATA.find(i => i.name === itemName);
    if (!item) return;

    activeSelectedItemId = itemName;

    // Actualizar estado visual activo en el grid
    document.querySelectorAll(".item-card").forEach(card => {
      card.classList.remove("active");
      if (card.querySelector(".item-name").innerText === itemName) {
        card.classList.add("active");
      }
    });

    const placeholder = document.getElementById("item-info-placeholder");
    const content = document.getElementById("item-detail-content");

    if (placeholder) placeholder.style.display = "none";

    const catLabels = {
      "Physical": "Físico",
      "Magic": "Mágico",
      "Defense": "Defensa"
    };

    content.innerHTML = `
      <div class="item-detail-header">
        <div class="item-detail-title-row">
          <h3 class="item-detail-name">${item.name}</h3>
        </div>
        <div class="item-detail-meta">
          <span class="item-detail-badge category">${catLabels[item.category] || item.category}</span>
          <span class="item-detail-badge price">💰 ${item.price} Oro</span>
        </div>
      </div>

      <div class="item-detail-section">
        <h4 class="item-detail-section-title">Atributos básicos</h4>
        <p class="item-detail-stats">${item.stats}</p>
      </div>

      <div class="item-detail-section">
        <h4 class="item-detail-section-title">Habilidad Pasiva Única</h4>
        <p class="item-detail-passive">${item.passive}</p>
      </div>

      <div class="item-detail-section">
        <h4 class="item-detail-section-title">Sinergia y Sugerencias</h4>
        <p class="item-detail-synergy">${item.synergies}</p>
      </div>

      <div class="item-detail-section">
        <h4 class="item-detail-section-title">Héroes Recomendados</h4>
        <div class="item-ideal-heroes">
          ${item.idealHeroes.map(heroName => {
            // Obtener el ID del héroe para poder abrir su modal al hacer clic
            const heroObj = HEROES_DATA.find(h => h.name.toLowerCase() === heroName.toLowerCase());
            const clickAttr = heroObj ? `onclick="openHeroModal('${heroObj.id}')"` : "";
            return `<span class="item-hero-tag" ${clickAttr}>${heroName}</span>`;
          }).join("")}
        </div>
      </div>
    `;

    content.style.display = "block";
  };


  // --- ACTUALIZAR ENLACE ACTIVO NAV SEGÚN SCROLL ---
  const sections = document.querySelectorAll("section");
  const navLinks = document.querySelectorAll(".nav-links a");

  function updateActiveNavLink() {
    let currentActiveId = "";
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.offsetHeight;
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        currentActiveId = section.getAttribute("id");
      }
    });

    if (currentActiveId) {
      navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${currentActiveId}`) {
          link.classList.add("active");
        }
      });
    }
  }

});
