const CONFIG = {
  brand: {
    name: "NexoWeb JM Studios",
    year: 2026,
    logo: "logo.jpg"
  },
  whatsapp: {
    url: "https://wa.me/573134510500",
    defaultMessage: "Hola NexoWeb JM Studios, quiero pedir una demo gratis para mi negocio"
  },
  social: {
    instagram: "https://www.instagram.com/nex_owebstudio?gwpx=MWN4b2MzbGh6ZGNtbQ==",
    facebook: "https://www.facebook.com/share/1eZZxrJ25n/"
  },
  demos: [
    {
      id: "barberias",
      category: "Barberías y salones",
      title: "Servicios y reservas",
      description: "Presenta tus servicios y facilita que tus clientes separen una cita.",
      visual: "barber",
      images: [
        {
          src: "images/demos/barberia-inicio.png",
          alt: "Inicio de Bruma Studio con agenda de citas"
        },
        {
          src: "images/demos/barberia-servicios.png",
          alt: "Servicios y precios de Bruma Studio"
        },
        {
          src: "images/demos/barberia-estudio.png",
          alt: "Espacio y equipo de Bruma Studio"
        },
        {
          src: "images/demos/barberia-reservas.png",
          alt: "Formulario de reserva de citas de Bruma Studio"
        }
      ],
      url: "",
      message: "Hola, quiero una página como la demo para barberías y salones."
    },
    {
      id: "tiendas",
      category: "Tiendas locales",
      title: "Catálogo digital",
      description: "Organiza tus productos para que las personas consulten y hagan pedidos.",
      visual: "store",
      images: [
        {
          src: "images/demos/tienda-inicio.png",
          alt: "Portada de Casa Nativa con acceso a su catálogo"
        },
        {
          src: "images/demos/tienda-catalogo.png",
          alt: "Productos destacados del catálogo de Casa Nativa"
        },
        {
          src: "images/demos/tienda-productos.png",
          alt: "Más productos y promociones del catálogo de Casa Nativa"
        }
      ],
      url: "",
      message: "Hola, quiero una página como la demo de tiendas locales para mi negocio."
    }
  ],
  demoContact: {
    heading: "¿Quieres saber más sobre páginas web demo?",
    description: "Comunícate con NexoStudios para conocer opciones y resolver tus dudas.",
    button: "Escríbenos por WhatsApp",
    message: "Hola NexoWeb JM Studios, quiero saber más sobre páginas web demo."
  },
  plans: [
    {
      id: "express",
      eyebrow: "Para empezar",
      name: "Web Informativa Express",
      price: "Desde $350.000 COP",
      description: "Ideal para emprendedores y servicios locales que necesitan presentar su negocio.",
      features: ["Diseño adaptable a celulares", "Servicios y datos de contacto", "Mapa y botón a WhatsApp", "Tiempo estimado: 48 horas"],
      message: "Hola, quiero información sobre el plan Web Informativa Express desde $350.000 COP.",
      popular: false
    },
    {
      id: "catalogo",
      eyebrow: "Para vender productos",
      name: "Catálogo Digital / Menú Interactivo",
      price: "Desde $550.000 COP",
      description: "Para comidas rápidas, tiendas y distribuidoras con productos para explorar.",
      features: ["Catálogo con filtros", "Carrito conectado a WhatsApp", "Diseño personalizado", "Tiempo estimado: 48 horas"],
      message: "Hola, quiero información sobre el plan Catálogo Digital / Menú Interactivo desde $550.000 COP.",
      popular: true
    },
    {
      id: "personalizada",
      eyebrow: "Diseño a tu medida",
      name: "Página web personalizada",
      price: "Cotización personalizada",
      description: "Puedes sumar catálogo, formularios, reservas y funciones a medida. Una base de datos —con opción de CockroachDB si encaja con el proyecto—, panel y demás funciones avanzadas se cotizan aparte.",
      features: ["Base de datos opcional (CockroachDB si aplica)", "Panel, usuarios, reservas o inventario", "Funciones avanzadas con costo adicional"],
      message: "Hola, quiero cotizar una página web personalizada. Quisiera revisar si necesito una base de datos como CockroachDB, qué funciones se pueden incluir y cuál sería el costo adicional y el procedimiento.",
      buttonLabel: "Cotizar página personalizada",
      popular: false
    },
    {
      id: "medida",
      eyebrow: "Funciones avanzadas",
      name: "Sistema Web a Medida",
      price: "Cotizar",
      description: "Para negocios que necesitan guardar información, gestionar procesos o conectar herramientas de su operación.",
      features: ["Base de datos; CockroachDB si aplica", "Panel, usuarios, reservas o inventario", "Integraciones y automatizaciones a medida"],
      message: "Hola, quiero cotizar un Sistema Web a Medida. Quisiera revisar opciones de base de datos como CockroachDB, panel e integraciones, y conocer el costo adicional y el proceso.",
      popular: false
    }
  ]
};

(() => {
  "use strict";

  const whatsappLink = (message) => {
    const url = new URL(CONFIG.whatsapp.url);
    url.searchParams.set("text", message || CONFIG.whatsapp.defaultMessage);
    return url.toString();
  };

  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);

  const renderDemos = () => {
    const container = document.querySelector("#demo-grid");
    if (!container) return;

    container.innerHTML = CONFIG.demos.map((demo) => {
      const liveDemo = demo.url
        ? `<a class="button button-outline demo-link" href="${escapeHtml(demo.url)}" target="_blank" rel="noopener noreferrer">Ver demo en vivo <span aria-hidden="true">↗</span></a>`
        : `<button class="button button-outline demo-link" type="button" disabled title="Agrega el enlace en CONFIG para activar esta demo">Ver demo en vivo</button>`;
      const hasGallery = Array.isArray(demo.images) && demo.images.length > 0;
      const imageLink = (image, className) => `
        <a class="${className}" href="${escapeHtml(image.src)}" target="_blank" rel="noopener noreferrer" aria-label="Abrir imagen completa: ${escapeHtml(image.alt)}">
          <img src="${escapeHtml(image.src)}" alt="${escapeHtml(image.alt)}" loading="lazy" decoding="async">
        </a>`;
      const visual = hasGallery
        ? `<div class="demo-gallery" role="group" aria-label="Capturas de ${escapeHtml(demo.category)}">
            ${imageLink(demo.images[0], "demo-gallery-feature")}
            <div class="demo-gallery-thumbnails">${demo.images.slice(1).map((image) => imageLink(image, "demo-gallery-thumb")).join("")}</div>
          </div>`
        : `<div class="demo-browser">
            <div class="demo-browser-top"><i></i><i></i><i></i></div>
            <div class="demo-browser-inner">
              <div class="demo-lines"><span></span><span></span><span></span><span></span><b></b></div>
              <div class="demo-picture"></div>
            </div>
          </div>`;

      return `
        <article class="demo-card" data-reveal>
          <div class="demo-visual${hasGallery ? " is-gallery" : ""}" data-visual="${escapeHtml(demo.visual)}"${hasGallery ? "" : ' aria-hidden="true"'}>
            ${visual}
          </div>
          <div class="demo-card-content">
            <p class="demo-category">${escapeHtml(demo.category)}</p>
            <h3>${escapeHtml(demo.title)}</h3>
            <p>${escapeHtml(demo.description)}</p>
            <div class="demo-actions">
              ${liveDemo}
              <a class="button button-whatsapp demo-contact" href="${escapeHtml(whatsappLink(demo.message))}">Quiero una así <span aria-hidden="true">↗</span></a>
            </div>
          </div>
        </article>`;
    }).join("");
  };

  const renderDemoContact = () => {
    const container = document.querySelector("#demo-contact");
    if (!container) return;

    container.innerHTML = `
      <div class="demo-contact-copy">
        <h3>${escapeHtml(CONFIG.demoContact.heading)}</h3>
        <p>${escapeHtml(CONFIG.demoContact.description)}</p>
      </div>
      <a class="button button-whatsapp button-large" href="${escapeHtml(whatsappLink(CONFIG.demoContact.message))}">
        ${escapeHtml(CONFIG.demoContact.button)} <span aria-hidden="true">↗</span>
      </a>`;
  };

  const renderPlans = () => {
    const container = document.querySelector("#pricing-grid");
    if (!container) return;

    container.innerHTML = CONFIG.plans.map((plan) => `
      <article class="plan-card${plan.popular ? " is-popular" : ""}" id="plan-${escapeHtml(plan.id)}" data-reveal>
        ${plan.popular ? '<span class="popular-label">Más popular</span>' : ""}
        <p class="plan-name">${escapeHtml(plan.eyebrow)}</p>
        <h3>${escapeHtml(plan.name)}</h3>
        <p class="plan-price">${escapeHtml(plan.price)}</p>
        <p>${escapeHtml(plan.description)}</p>
        <ul class="plan-features">${plan.features.map((feature) => `<li>${escapeHtml(feature)}</li>`).join("")}</ul>
        <a class="button plan-button${plan.popular ? " button-whatsapp" : " button-outline"}" href="${escapeHtml(whatsappLink(plan.message))}">${escapeHtml(plan.buttonLabel || "Consultar este plan")}</a>
      </article>
    `).join("");
  };

  const applyConfig = () => {
    document.querySelectorAll("[data-whatsapp]").forEach((link) => {
      const message = link.dataset.whatsapp === "default"
        ? CONFIG.whatsapp.defaultMessage
        : link.dataset.whatsapp;
      link.href = whatsappLink(message);
    });

    document.querySelectorAll("[data-social]").forEach((link) => {
      const network = link.dataset.social;
      if (network === "whatsapp") {
        link.href = whatsappLink(CONFIG.whatsapp.defaultMessage);
      } else if (CONFIG.social[network]) {
        link.href = CONFIG.social[network];
        link.hidden = false;
      } else {
        link.hidden = true;
      }
    });

    if (CONFIG.brand.logo) {
      document.querySelectorAll(".brand-mark").forEach((mark) => {
        const image = document.createElement("img");
        image.className = "brand-logo-image";
        image.src = CONFIG.brand.logo;
        image.alt = "";
        image.decoding = "async";
        image.hidden = true;
        image.addEventListener("load", () => {
          image.hidden = false;
          const fallback = mark.querySelector("svg");
          if (fallback) fallback.hidden = true;
        }, { once: true });
        image.addEventListener("error", () => image.remove(), { once: true });
        mark.append(image);
      });
    }

    document.querySelectorAll("[data-current-year]").forEach((element) => {
      element.textContent = String(CONFIG.brand.year);
    });
  };

  const initializeMenu = () => {
    const toggle = document.querySelector(".menu-toggle");
    const navigation = document.querySelector("#primary-navigation");
    if (!toggle || !navigation) return;

    const closeMenu = () => {
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Abrir menú de navegación");
      navigation.classList.remove("is-open");
      document.body.classList.remove("menu-open");
    };

    toggle.addEventListener("click", () => {
      const isOpen = toggle.getAttribute("aria-expanded") !== "true";
      toggle.setAttribute("aria-expanded", String(isOpen));
      toggle.setAttribute("aria-label", isOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación");
      navigation.classList.toggle("is-open", isOpen);
      document.body.classList.toggle("menu-open", isOpen);
    });

    navigation.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        closeMenu();
        toggle.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 850) closeMenu();
    });
  };

  const initializeFaq = () => {
    const questions = [...document.querySelectorAll(".faq-question")];
    questions.forEach((question) => {
      question.addEventListener("click", () => {
        const isOpen = question.getAttribute("aria-expanded") === "true";
        const answer = document.getElementById(question.getAttribute("aria-controls"));
        question.setAttribute("aria-expanded", String(!isOpen));
        if (answer) answer.hidden = isOpen;
      });
    });
  };

  const initializeReveals = () => {
    const elements = document.querySelectorAll("[data-reveal]");
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -24px 0px" });

    elements.forEach((element) => observer.observe(element));
  };

  renderDemos();
  renderDemoContact();
  renderPlans();
  applyConfig();
  initializeMenu();
  initializeFaq();
  initializeReveals();
})();
