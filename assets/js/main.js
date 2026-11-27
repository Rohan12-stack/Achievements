/**
* Template Name: Gp
* Template URL: https://bootstrapmade.com/gp-free-multipurpose-html-bootstrap-template/
* Updated: Aug 15 2024 with Bootstrap v5.3.3
* Author: BootstrapMade.com
* License: https://bootstrapmade.com/license/
*/

(function() {
  "use strict";

  /**
   * Apply .scrolled class to the body as the page is scrolled down
   */
  function toggleScrolled() {
    const selectBody = document.querySelector('body');
    const selectHeader = document.querySelector('#header');
    if (!selectHeader.classList.contains('scroll-up-sticky') && !selectHeader.classList.contains('sticky-top') && !selectHeader.classList.contains('fixed-top')) return;
    window.scrollY > 100 ? selectBody.classList.add('scrolled') : selectBody.classList.remove('scrolled');
  }

  document.addEventListener('scroll', toggleScrolled);
  window.addEventListener('load', toggleScrolled);

  /**
   * Mobile nav toggle
   */
  const mobileNavToggleBtn = document.querySelector('.mobile-nav-toggle');

  function mobileNavToogle() {
    document.querySelector('body').classList.toggle('mobile-nav-active');
    mobileNavToggleBtn.classList.toggle('bi-list');
    mobileNavToggleBtn.classList.toggle('bi-x');
  }
  if (mobileNavToggleBtn) {
    mobileNavToggleBtn.addEventListener('click', mobileNavToogle);
  }

  /**
   * Hide mobile nav on same-page/hash links
   */
  document.querySelectorAll('#navmenu a').forEach(navmenu => {
    navmenu.addEventListener('click', () => {
      if (document.querySelector('.mobile-nav-active')) {
        mobileNavToogle();
      }
    });

  });

  /**
   * Toggle mobile nav dropdowns
   */
  document.querySelectorAll('.navmenu .toggle-dropdown').forEach(navmenu => {
    navmenu.addEventListener('click', function(e) {
      e.preventDefault();
      this.parentNode.classList.toggle('active');
      this.parentNode.nextElementSibling.classList.toggle('dropdown-active');
      e.stopImmediatePropagation();
    });
  });

  /**
   * Preloader
   */
  const preloader = document.querySelector('#preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      preloader.remove();
    });
  }

  /**
   * Scroll top button
   */
  let scrollTop = document.querySelector('.scroll-top');

  function toggleScrollTop() {
    if (scrollTop) {
      window.scrollY > 100 ? scrollTop.classList.add('active') : scrollTop.classList.remove('active');
    }
  }
  scrollTop.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  window.addEventListener('load', toggleScrollTop);
  document.addEventListener('scroll', toggleScrollTop);

  /**
   * Animation on scroll function and init
   */
  function aosInit() {
    AOS.init({
      duration: 600,
      easing: 'ease-in-out',
      once: true,
      mirror: false
    });
  }
  // Start animations as soon as the HTML is ready instead of waiting for every
  // certificate image to download (which hid the Projects cards on first visit).
  aosInit();
  // Recalculate animation trigger positions once everything has loaded.
  window.addEventListener('load', () => AOS.refresh());

  /**
   * Init swiper sliders
   */
  function initSwiper() {
    document.querySelectorAll(".init-swiper").forEach(function(swiperElement) {
      let config = JSON.parse(
        swiperElement.querySelector(".swiper-config").innerHTML.trim()
      );

      if (swiperElement.classList.contains("swiper-tab")) {
        initSwiperWithCustomPagination(swiperElement, config);
      } else {
        new Swiper(swiperElement, config);
      }
    });
  }

  window.addEventListener("load", initSwiper);

  /**
   * Initiate glightbox
   */
  const glightbox = GLightbox({
    selector: '.glightbox'
  });

  /**
   * Scroll to the section named in the URL hash (e.g. index.html#projects).
   * The certificate grid above Projects changes height when its images load
   * and isotope re-lays it out, so we re-align after that layout as well,
   * until the user starts scrolling themselves.
   */
  let hashTarget = null;
  try {
    hashTarget = window.location.hash ? document.querySelector(window.location.hash) : null;
  } catch (err) {
    hashTarget = null; // hash is not a valid CSS selector
  }
  let hashScrollPending = !!hashTarget;

  function scrollToHashTarget() {
    if (!hashScrollPending) return;
    const marginTop = parseInt(getComputedStyle(hashTarget).scrollMarginTop) || 0;
    window.scrollTo({
      top: hashTarget.getBoundingClientRect().top + window.scrollY - marginTop,
      behavior: 'smooth'
    });
  }

  if (hashScrollPending) {
    ['wheel', 'touchstart', 'keydown', 'mousedown'].forEach(evt => {
      window.addEventListener(evt, () => { hashScrollPending = false; }, { passive: true });
    });
    window.addEventListener('load', () => {
      setTimeout(scrollToHashTarget, 100);
      // Stop auto-correcting once the page has settled.
      setTimeout(() => { hashScrollPending = false; }, 2500);
    });
  }

  /**
   * Project pages: the "BACK" logo (class back-to-projects) links to
   * index.html#projects. If the visitor came straight from the index page,
   * go back in history instead so the browser restores the exact scroll position.
   */
  document.querySelectorAll('.back-to-projects').forEach(link => {
    link.addEventListener('click', (e) => {
      // In-page links (#details, #features...) added history entries; just follow the link.
      if (window.location.hash || window.history.length < 2) return;
      let ref;
      try {
        ref = new URL(document.referrer);
      } catch (err) {
        return; // no referrer (direct visit / shared link)
      }
      const indexPath = new URL('index.html', window.location.href).pathname;
      const rootPath = new URL('./', window.location.href).pathname;
      if (ref.origin === window.location.origin && (ref.pathname === indexPath || ref.pathname === rootPath)) {
        e.preventDefault();
        window.history.back();
      }
    });
  });

  /**
   * Init isotope layout and filters
   */
  document.querySelectorAll('.isotope-layout').forEach(function(isotopeItem) {

    let layout = isotopeItem.getAttribute('data-layout') || 'masonry';
  
    let filter = isotopeItem.getAttribute('data-default-filter') || '*';
  
    let sort = isotopeItem.getAttribute('data-sort') || 'original-order';
  
    let initIsotope = new Isotope(
      isotopeItem.querySelector('.isotope-container'),
      {
        itemSelector: '.isotope-item',
        layoutMode: layout,
        filter: filter,
        sortBy: sort
      }
    );

    // The certificate grid changes height when its images arrive, which moves
    // the Projects section down. Tell AOS so its scroll triggers stay correct.
    initIsotope.on('layoutComplete', function() {
      AOS.refresh();
      scrollToHashTarget();
    });

    imagesLoaded(
      isotopeItem.querySelector('.isotope-container'),
      function() {
        initIsotope.layout();
      }
    );
  
    isotopeItem.querySelectorAll('.isotope-filters li')
      .forEach(function(filters){
  
        filters.addEventListener('click',function(){
  
          isotopeItem
          .querySelector('.filter-active')
          .classList.remove('filter-active');
  
          this.classList.add('filter-active');
  
          initIsotope.arrange({
            filter:this.getAttribute('data-filter')
          });
  
        });
  
      });
  
  });

  /**
   * Initiate Pure Counter
   */
  new PureCounter();

  /**
   * Navmenu Scrollspy
   */
  let navmenulinks = document.querySelectorAll('.navmenu a');

  function navmenuScrollspy() {
    navmenulinks.forEach(navmenulink => {
      if (!navmenulink.hash) return;
      let section = document.querySelector(navmenulink.hash);
      if (!section) return;
      let position = window.scrollY + 200;
      if (position >= section.offsetTop && position <= (section.offsetTop + section.offsetHeight)) {
        document.querySelectorAll('.navmenu a.active').forEach(link => link.classList.remove('active'));
        navmenulink.classList.add('active');
      } else {
        navmenulink.classList.remove('active');
      }
    })
  }
  window.addEventListener('load', navmenuScrollspy);
  document.addEventListener('scroll', navmenuScrollspy);

})();
