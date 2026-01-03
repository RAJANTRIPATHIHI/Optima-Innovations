document.addEventListener('DOMContentLoaded', function() {
  initMobileMenu();
  initScrollEffects();
  initAnimatedCounters();
  initServiceModals();
  initTabs();
  initContactForm();
  initFAQ();
});

function initMobileMenu() {
  const toggle = document.getElementById('mobileMenuToggle');
  const menu = document.getElementById('navMenu');

  if (toggle && menu) {
    toggle.addEventListener('click', function() {
      toggle.classList.toggle('active');
      menu.classList.toggle('active');
    });

    const menuLinks = menu.querySelectorAll('a');
    menuLinks.forEach(link => {
      link.addEventListener('click', function() {
        toggle.classList.remove('active');
        menu.classList.remove('active');
      });
    });
  }
}

function initScrollEffects() {
  const navbar = document.getElementById('navbar');

  if (navbar) {
    window.addEventListener('scroll', function() {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });
  }

  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);

  document.querySelectorAll('.feature-card, .team-card, .value-card, .process-step').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });
}

function initAnimatedCounters() {
  const counters = document.querySelectorAll('.stat-number');

  if (counters.length === 0) return;

  const observerOptions = {
    threshold: 0.5
  };

  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const counter = entry.target;
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;

        const updateCounter = function() {
          current += increment;
          if (current < target) {
            counter.textContent = Math.floor(current);
            requestAnimationFrame(updateCounter);
          } else {
            counter.textContent = target;
          }
        };

        updateCounter();
        observer.unobserve(counter);
      }
    });
  }, observerOptions);

  counters.forEach(counter => observer.observe(counter));
}

function initServiceModals() {
  const modal = document.getElementById('serviceModal');
  const modalBody = document.getElementById('modalBody');
  const modalClose = document.getElementById('modalClose');
  const modalBtns = document.querySelectorAll('.service-modal-btn');

  if (!modal) return;

  const serviceDetails = {
    cloud: {
      title: 'Cloud Computing Solutions',
      content: `
        <p>Our cloud computing solutions help organizations leverage the power of cloud technology to improve agility, reduce costs, and scale efficiently.</p>
        <h4 style="margin-top: 24px; margin-bottom: 12px; font-size: 20px;">Key Benefits:</h4>
        <ul style="list-style: disc; padding-left: 24px; color: #6b7280; line-height: 1.8;">
          <li>Reduce infrastructure costs by up to 40%</li>
          <li>Scale resources on-demand without capital investment</li>
          <li>Improve disaster recovery and business continuity</li>
          <li>Access enterprise-grade security and compliance</li>
          <li>Enable remote work and global collaboration</li>
        </ul>
        <p style="margin-top: 20px;">We work with leading cloud providers including AWS, Azure, and Google Cloud to deliver solutions tailored to your needs.</p>
      `
    },
    development: {
      title: 'Custom Software Development',
      content: `
        <p>We build custom software solutions that perfectly align with your business processes and strategic goals.</p>
        <h4 style="margin-top: 24px; margin-bottom: 12px; font-size: 20px;">Our Approach:</h4>
        <ul style="list-style: disc; padding-left: 24px; color: #6b7280; line-height: 1.8;">
          <li>Requirements analysis and discovery workshops</li>
          <li>Agile development with regular feedback cycles</li>
          <li>Modern tech stack selection based on your needs</li>
          <li>Comprehensive testing and quality assurance</li>
          <li>Deployment and post-launch support</li>
        </ul>
        <p style="margin-top: 20px;">Our team has expertise in web applications, mobile apps, enterprise software, and API development.</p>
      `
    },
    transformation: {
      title: 'Digital Transformation',
      content: `
        <p>Navigate the digital age with strategic transformation initiatives that modernize your business operations and customer experiences.</p>
        <h4 style="margin-top: 24px; margin-bottom: 12px; font-size: 20px;">Transformation Areas:</h4>
        <ul style="list-style: disc; padding-left: 24px; color: #6b7280; line-height: 1.8;">
          <li>Process automation and workflow optimization</li>
          <li>Customer experience enhancement</li>
          <li>Data-driven decision making</li>
          <li>Legacy system modernization</li>
          <li>Cultural change and adoption</li>
        </ul>
        <p style="margin-top: 20px;">We help organizations embrace digital technologies while managing change effectively across the enterprise.</p>
      `
    },
    analytics: {
      title: 'Data Analytics & Business Intelligence',
      content: `
        <p>Transform raw data into actionable insights that drive informed decision-making and business growth.</p>
        <h4 style="margin-top: 24px; margin-bottom: 12px; font-size: 20px;">What We Deliver:</h4>
        <ul style="list-style: disc; padding-left: 24px; color: #6b7280; line-height: 1.8;">
          <li>Interactive dashboards and reports</li>
          <li>Predictive analytics and forecasting</li>
          <li>Customer behavior analysis</li>
          <li>Real-time operational metrics</li>
          <li>Data warehouse design and implementation</li>
        </ul>
        <p style="margin-top: 20px;">Our analytics solutions integrate with your existing systems and provide insights across all areas of your business.</p>
      `
    },
    security: {
      title: 'Cybersecurity Services',
      content: `
        <p>Protect your organization from cyber threats with comprehensive security solutions and proactive monitoring.</p>
        <h4 style="margin-top: 24px; margin-bottom: 12px; font-size: 20px;">Security Services:</h4>
        <ul style="list-style: disc; padding-left: 24px; color: #6b7280; line-height: 1.8;">
          <li>Security assessments and vulnerability testing</li>
          <li>24/7 threat monitoring and incident response</li>
          <li>Compliance management (GDPR, HIPAA, SOC 2)</li>
          <li>Security training and awareness programs</li>
          <li>Secure architecture design and implementation</li>
        </ul>
        <p style="margin-top: 20px;">We help organizations build robust security postures that protect assets while enabling business innovation.</p>
      `
    },
    consulting: {
      title: 'IT Consulting & Strategy',
      content: `
        <p>Expert guidance to help you make the right technology decisions and maximize your IT investments.</p>
        <h4 style="margin-top: 24px; margin-bottom: 12px; font-size: 20px;">Consulting Services:</h4>
        <ul style="list-style: disc; padding-left: 24px; color: #6b7280; line-height: 1.8;">
          <li>Technology strategy and roadmap development</li>
          <li>IT infrastructure assessment and optimization</li>
          <li>Vendor evaluation and selection</li>
          <li>Enterprise architecture planning</li>
          <li>IT governance framework implementation</li>
        </ul>
        <p style="margin-top: 20px;">Our consultants bring years of experience across industries to help you navigate complex technology decisions.</p>
      `
    }
  };

  modalBtns.forEach(btn => {
    btn.addEventListener('click', function() {
      const service = this.getAttribute('data-service');
      const details = serviceDetails[service];

      if (details) {
        modalBody.innerHTML = `
          <h3>${details.title}</h3>
          ${details.content}
        `;
        modal.classList.add('active');
      }
    });
  });

  if (modalClose) {
    modalClose.addEventListener('click', function() {
      modal.classList.remove('active');
    });
  }

  modal.addEventListener('click', function(e) {
    if (e.target === modal) {
      modal.classList.remove('active');
    }
  });
}

function initTabs() {
  const tabButtons = document.querySelectorAll('.tab-button');

  tabButtons.forEach(button => {
    button.addEventListener('click', function() {
      const targetTab = this.getAttribute('data-tab');

      tabButtons.forEach(btn => btn.classList.remove('active'));
      this.classList.add('active');

      document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
      });

      const targetContent = document.getElementById(targetTab);
      if (targetContent) {
        targetContent.classList.add('active');
      }
    });
  });

  const contactBtns = document.querySelectorAll('.contact-btn');
  contactBtns.forEach(btn => {
    btn.addEventListener('click', function(e) {
      e.preventDefault();
      window.location.href = 'contact.html';
    });
  });
}

function initContactForm() {
  const form = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');
  const sendAnotherBtn = document.getElementById('sendAnother');

  if (!form) return;

  form.addEventListener('submit', function(e) {
    e.preventDefault();

    clearErrors();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    let isValid = true;

    if (name.length < 2) {
      showError('nameError', 'Please enter a valid name');
      isValid = false;
    }

    if (!isValidEmail(email)) {
      showError('emailError', 'Please enter a valid email address');
      isValid = false;
    }

    if (message.length < 10) {
      showError('messageError', 'Please enter a message (minimum 10 characters)');
      isValid = false;
    }

    if (isValid) {
      form.style.display = 'none';
      formSuccess.classList.add('active');

      console.log('Form submitted:', {
        name,
        email,
        phone: document.getElementById('phone').value,
        company: document.getElementById('company').value,
        service: document.getElementById('service').value,
        budget: document.getElementById('budget').value,
        message,
        newsletter: document.getElementById('newsletter').checked
      });
    }
  });

  if (sendAnotherBtn) {
    sendAnotherBtn.addEventListener('click', function() {
      form.reset();
      form.style.display = 'block';
      formSuccess.classList.remove('active');
    });
  }
}

function showError(elementId, message) {
  const errorElement = document.getElementById(elementId);
  if (errorElement) {
    errorElement.textContent = message;
  }
}

function clearErrors() {
  document.querySelectorAll('.error-message').forEach(el => {
    el.textContent = '';
  });
}

function isValidEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

function initFAQ() {
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');

    question.addEventListener('click', function() {
      const isActive = item.classList.contains('active');

      faqItems.forEach(faq => faq.classList.remove('active'));

      if (!isActive) {
        item.classList.add('active');
      }
    });
  });
}