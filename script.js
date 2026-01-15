const defaultConfig = {
      site_title: "Burnt",
      tagline: "Frontend Developer",
      hero_title: "Building fast, beautiful web experiences",
      hero_subtitle: "I help small businesses and creators turn ideas into polished digital products that work.",
      cta_button: "Start a project",
      about_heading: "Sum / Burnt",
      about_text: "I'm a frontend developer who cares about speed and quality. I build websites that load fast, look great, and actually help your business grow.",
      work_heading: "Recent projects",
      project_1_title: "E-commerce Redesign",
      project_1_desc: "Rebuilt a slow online store from scratch. Cut load time by 60% and increased conversions by 40%.",
      project_2_title: "Creator Portfolio",
      project_2_desc: "Designed and developed a portfolio site that helped a photographer book 3x more clients in the first month.",
      project_3_title: "SaaS Dashboard",
      project_3_desc: "Built a clean, responsive dashboard for a startup. Focus on speed and mobile-first design.",
      contact_heading: "Let's work together",
      contact_subheading: "Have a project in mind? Let's talk about how I can help you build something great.",
      contact_button: "Get in touch",
      background_color: "#0a0e27",
      accent_color: "#60a5fa",
      text_color: "#e0e6ed",
      surface_color: "#1a1f3a",
      button_color: "#3b82f6",
      font_family: "Inter",
      font_size: 16
    };

    async function onConfigChange(config) {
      const siteTitle = document.getElementById('site-title');
      const tagline = document.getElementById('tagline');
      const heroTitle = document.getElementById('hero-title');
      const heroSubtitle = document.getElementById('hero-subtitle');
      const ctaButton = document.getElementById('cta-button');
      const aboutHeading = document.getElementById('about-heading');
      const aboutText = document.getElementById('about-text');
      const workHeading = document.getElementById('work-heading');
      const project1Title = document.getElementById('project-1-title');
      const project1Desc = document.getElementById('project-1-desc');
      const project2Title = document.getElementById('project-2-title');
      const project2Desc = document.getElementById('project-2-desc');
      const project3Title = document.getElementById('project-3-title');
      const project3Desc = document.getElementById('project-3-desc');
      const contactHeading = document.getElementById('contact-heading');
      const contactSubheading = document.getElementById('contact-subheading');
      const contactButton = document.getElementById('contact-button');

      if (siteTitle) siteTitle.textContent = config.site_title || defaultConfig.site_title;
      if (tagline) tagline.textContent = config.tagline || defaultConfig.tagline;
      if (heroTitle) heroTitle.textContent = config.hero_title || defaultConfig.hero_title;
      if (heroSubtitle) heroSubtitle.textContent = config.hero_subtitle || defaultConfig.hero_subtitle;
      if (ctaButton) ctaButton.textContent = config.cta_button || defaultConfig.cta_button;
      if (aboutHeading) aboutHeading.textContent = config.about_heading || defaultConfig.about_heading;
      if (aboutText) aboutText.textContent = config.about_text || defaultConfig.about_text;
      if (workHeading) workHeading.textContent = config.work_heading || defaultConfig.work_heading;
      if (project1Title) project1Title.textContent = config.project_1_title || defaultConfig.project_1_title;
      if (project1Desc) project1Desc.textContent = config.project_1_desc || defaultConfig.project_1_desc;
      if (project2Title) project2Title.textContent = config.project_2_title || defaultConfig.project_2_title;
      if (project2Desc) project2Desc.textContent = config.project_2_desc || defaultConfig.project_2_desc;
      if (project3Title) project3Title.textContent = config.project_3_title || defaultConfig.project_3_title;
      if (project3Desc) project3Desc.textContent = config.project_3_desc || defaultConfig.project_3_desc;
      if (contactHeading) contactHeading.textContent = config.contact_heading || defaultConfig.contact_heading;
      if (contactSubheading) contactSubheading.textContent = config.contact_subheading || defaultConfig.contact_subheading;
      if (contactButton) contactButton.textContent = config.contact_button || defaultConfig.contact_button;

      const customFont = config.font_family || defaultConfig.font_family;
      const baseFontStack = '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      const baseSize = config.font_size || defaultConfig.font_size;

      document.body.style.fontFamily = `${customFont}, ${baseFontStack}`;
      document.body.style.fontSize = `${baseSize}px`;

      if (heroTitle) heroTitle.style.fontSize = `${baseSize * 2.8}px`;
      if (heroSubtitle) heroSubtitle.style.fontSize = `${baseSize * 1.35}px`;
      if (aboutHeading) aboutHeading.style.fontSize = `${baseSize * 3}px`;
      if (workHeading) workHeading.style.fontSize = `${baseSize * 3}px`;
      if (contactHeading) contactHeading.style.fontSize = `${baseSize * 3}px`;

      const bgColor = config.background_color || defaultConfig.background_color;
      const accentColor = config.accent_color || defaultConfig.accent_color;
      const textColor = config.text_color || defaultConfig.text_color;
      const surfaceColor = config.surface_color || defaultConfig.surface_color;
      const buttonColor = config.button_color || defaultConfig.button_color;

      document.body.style.background = `linear-gradient(135deg, ${bgColor} 0%, ${surfaceColor} 50%, ${bgColor} 100%)`;
      document.body.style.color = textColor;

      const siteLogoEl = document.querySelector('.site-logo');
      if (siteLogoEl) siteLogoEl.style.color = accentColor;

      const navLinks = document.querySelectorAll('.nav-link');
      navLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
          this.style.color = accentColor;
        });
        link.addEventListener('mouseleave', function() {
          this.style.color = '#94a3b8';
        });
      });

      const ctaButtons = document.querySelectorAll('.cta-button');
      ctaButtons.forEach(button => {
        button.style.background = `linear-gradient(135deg, ${buttonColor} 0%, ${buttonColor} 100%)`;
      });

      const heroBadge = document.querySelector('.hero-badge');
      if (heroBadge) {
        heroBadge.style.background = `${accentColor}1A`;
        heroBadge.style.borderColor = `${accentColor}4D`;
        heroBadge.style.color = accentColor;
      }

      const sectionLabels = document.querySelectorAll('.section-label');
      sectionLabels.forEach(label => {
        label.style.color = accentColor;
      });
    }

    function mapToCapabilities(config) {
      return {
        recolorables: [
          {
            get: () => config.background_color || defaultConfig.background_color,
            set: (value) => {
              config.background_color = value;
              window.elementSdk.setConfig({ background_color: value });
            }
          },
          {
            get: () => config.surface_color || defaultConfig.surface_color,
            set: (value) => {
              config.surface_color = value;
              window.elementSdk.setConfig({ surface_color: value });
            }
          },
          {
            get: () => config.text_color || defaultConfig.text_color,
            set: (value) => {
              config.text_color = value;
              window.elementSdk.setConfig({ text_color: value });
            }
          },
          {
            get: () => config.button_color || defaultConfig.button_color,
            set: (value) => {
              config.button_color = value;
              window.elementSdk.setConfig({ button_color: value });
            }
          },
          {
            get: () => config.accent_color || defaultConfig.accent_color,
            set: (value) => {
              config.accent_color = value;
              window.elementSdk.setConfig({ accent_color: value });
            }
          }
        ],
        borderables: [],
        fontEditable: {
          get: () => config.font_family || defaultConfig.font_family,
          set: (value) => {
            config.font_family = value;
            window.elementSdk.setConfig({ font_family: value });
          }
        },
        fontSizeable: {
          get: () => config.font_size || defaultConfig.font_size,
          set: (value) => {
            config.font_size = value;
            window.elementSdk.setConfig({ font_size: value });
          }
        }
      };
    }

    function mapToEditPanelValues(config) {
      return new Map([
        ["site_title", config.site_title || defaultConfig.site_title],
        ["tagline", config.tagline || defaultConfig.tagline],
        ["hero_title", config.hero_title || defaultConfig.hero_title],
        ["hero_subtitle", config.hero_subtitle || defaultConfig.hero_subtitle],
        ["cta_button", config.cta_button || defaultConfig.cta_button],
        ["about_heading", config.about_heading || defaultConfig.about_heading],
        ["about_text", config.about_text || defaultConfig.about_text],
        ["work_heading", config.work_heading || defaultConfig.work_heading],
        ["project_1_title", config.project_1_title || defaultConfig.project_1_title],
        ["project_1_desc", config.project_1_desc || defaultConfig.project_1_desc],
        ["project_2_title", config.project_2_title || defaultConfig.project_2_title],
        ["project_2_desc", config.project_2_desc || defaultConfig.project_2_desc],
        ["project_3_title", config.project_3_title || defaultConfig.project_3_title],
        ["project_3_desc", config.project_3_desc || defaultConfig.project_3_desc],
        ["contact_heading", config.contact_heading || defaultConfig.contact_heading],
        ["contact_subheading", config.contact_subheading || defaultConfig.contact_subheading],
        ["contact_button", config.contact_button || defaultConfig.contact_button]
      ]);
    }

    if (window.elementSdk) {
      window.elementSdk.init({
        defaultConfig,
        onConfigChange,
        mapToCapabilities,
        mapToEditPanelValues
      });
    }

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
(function(){function c(){var b=a.contentDocument||a.contentWindow.document;if(b){var d=b.createElement('script');d.innerHTML="window.__CF$cv$params={r:'9be29089978a3e2e',t:'MTc2ODQ1MDY1OS4wMDAwMDA='};var a=document.createElement('script');a.nonce='';a.src='/cdn-cgi/challenge-platform/scripts/jsd/main.js';document.getElementsByTagName('head')[0].appendChild(a);";b.getElementsByTagName('head')[0].appendChild(d)}}if(document.body){var a=document.createElement('iframe');a.height=1;a.width=1;a.style.position='absolute';a.style.top=0;a.style.left=0;a.style.border='none';a.style.visibility='hidden';document.body.appendChild(a);if('loading'!==document.readyState)c();else if(window.addEventListener)document.addEventListener('DOMContentLoaded',c);else{var e=document.onreadystatechange||function(){};document.onreadystatechange=function(b){e(b);'loading'!==document.readyState&&(document.onreadystatechange=e,c())}}}})();