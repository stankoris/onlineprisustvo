(function () {

  'use strict';



  /*
   * =========================================================
   * EMAILJS
   * =========================================================
   *
   * KASNIJE MENJAŠ SAMO OVE TRI VREDNOSTI.
   */

  const EMAILJS_PUBLIC_KEY =
    'NyCBnbu2b0tyU63Uq';

  const EMAILJS_SERVICE_ID =
    'service_hriv66a';

  const EMAILJS_TEMPLATE_ID =
    'template_m79xhpv';



  /*
   * =========================================================
   * ELEMENTS
   * =========================================================
   */

  const nav =
    document.getElementById('nav');

  const burger =
    document.getElementById('burger');

  const menu =
    document.getElementById('menu');

  const form =
    document.getElementById('contact-form');

  const formStatus =
    document.getElementById('form-status');

  const formSuccess =
    document.getElementById('form-success');

  const submitButton =
    document.getElementById('submit-button');

  const planSelect =
    document.getElementById('plan');

  const submittedAt =
    document.getElementById('submitted-at');



  /*
   * =========================================================
   * NAVIGATION
   * =========================================================
   */

  function handleScroll() {

    if (!nav) {
      return;
    }

    nav.classList.toggle(
      'scrolled',
      window.scrollY > 8
    );

  }


  window.addEventListener(
    'scroll',
    handleScroll,
    {
      passive: true
    }
  );


  handleScroll();



  /*
   * Mobile menu
   */

  function menuIsOpen() {

    if (!burger) {
      return false;
    }

    return (
      burger.getAttribute(
        'aria-expanded'
      ) === 'true'
    );

  }



  function setMenu(open) {

    if (
      !menu ||
      !burger
    ) {
      return;
    }


    menu.classList.toggle(
      'open',
      open
    );


    burger.setAttribute(
      'aria-expanded',
      String(open)
    );


    burger.setAttribute(
      'aria-label',

      open
        ? 'Zatvori meni'
        : 'Otvori meni'
    );

  }



  if (burger) {

    burger.addEventListener(
      'click',
      function () {

        setMenu(
          !menuIsOpen()
        );

      }
    );

  }



  if (menu) {

    menu.addEventListener(
      'click',
      function (event) {

        if (
          event.target.closest('a')
        ) {

          setMenu(false);

        }

      }
    );

  }



  document.addEventListener(
    'click',
    function (event) {

      if (
        !menu ||
        !burger ||
        !menuIsOpen()
      ) {
        return;
      }


      if (
        !menu.contains(event.target) &&
        !burger.contains(event.target)
      ) {

        setMenu(false);

      }

    }
  );



  document.addEventListener(
    'keydown',
    function (event) {

      if (
        event.key === 'Escape' &&
        menuIsOpen()
      ) {

        setMenu(false);

        burger.focus();

      }

    }
  );



  window.addEventListener(
    'resize',
    function () {

      if (
        window.innerWidth >= 1024 &&
        menuIsOpen()
      ) {

        setMenu(false);

      }

    }
  );



  /*
   * =========================================================
   * FAQ
   * =========================================================
   */

  const faqButtons =
    document.querySelectorAll(
      '.faq button'
    );


  faqButtons.forEach(
    function (button) {

      button.addEventListener(
        'click',
        function () {

          const currentlyOpen =
            button.getAttribute(
              'aria-expanded'
            ) === 'true';



          faqButtons.forEach(
            function (otherButton) {

              if (
                otherButton === button
              ) {
                return;
              }


              otherButton.setAttribute(
                'aria-expanded',
                'false'
              );


              const id =
                otherButton.getAttribute(
                  'aria-controls'
                );


              const answer =
                document.getElementById(id);


              if (answer) {

                answer.classList.remove(
                  'open'
                );

              }

            }
          );



          button.setAttribute(
            'aria-expanded',
            String(!currentlyOpen)
          );


          const answer =
            document.getElementById(
              button.getAttribute(
                'aria-controls'
              )
            );


          if (answer) {

            answer.classList.toggle(
              'open',
              !currentlyOpen
            );

          }

        }
      );

    }
  );



  /*
   * =========================================================
   * REDUCED MOTION
   * =========================================================
   */

  const reducedMotion =
    window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;



  /*
   * =========================================================
   * SCROLL REVEAL
   * =========================================================
   */

  const revealItems =
    document.querySelectorAll(
      '.reveal'
    );


  if (reducedMotion) {

    revealItems.forEach(
      function (item) {

        item.classList.add(
          'visible'
        );

      }
    );

  }

  else if (
    'IntersectionObserver'
    in window
  ) {

    const observer =
      new IntersectionObserver(

        function (entries) {

          entries.forEach(
            function (entry) {

              if (
                !entry.isIntersecting
              ) {
                return;
              }


              entry.target
                .classList.add(
                  'visible'
                );


              observer.unobserve(
                entry.target
              );

            }
          );

        },

        {
          threshold:
            0.12,

          rootMargin:
            '0px 0px -30px 0px'
        }

      );


    revealItems.forEach(
      function (item) {

        observer.observe(
          item
        );

      }
    );

  }

  else {

    revealItems.forEach(
      function (item) {

        item.classList.add(
          'visible'
        );

      }
    );

  }



  /*
   * =========================================================
   * PRICING BUTTONS
   * =========================================================
   */

  const planButtons =
    document.querySelectorAll(
      '.plan-button'
    );


  planButtons.forEach(
    function (button) {

      button.addEventListener(
        'click',
        function () {

          const selectedPlan =
            button.dataset.plan;


          if (planSelect) {

            planSelect.value =
              selectedPlan;

          }


          const contact =
            document.getElementById(
              'kontakt'
            );


          if (contact) {

            contact.scrollIntoView({

              behavior:
                reducedMotion
                  ? 'auto'
                  : 'smooth',

              block:
                'start'

            });

          }

        }
      );

    }
  );



  /*
   * =========================================================
   * THEME PICKER
   * =========================================================
   */

  const themePreview =
    document.getElementById(
      'theme-preview'
    );

  const themeHidden =
    document.getElementById(
      'color-theme'
    );

  const backgroundColorField =
    document.getElementById(
      'background-color'
    );

  const textColorField =
    document.getElementById(
      'text-color'
    );

  const customBg =
    document.getElementById(
      'custom-bg'
    );

  const customText =
    document.getElementById(
      'custom-text'
    );

  const contrastStatus =
    document.getElementById(
      'contrast-status'
    );

  const themeRadios =
    document.querySelectorAll(
      'input[name="theme_choice"]'
    );



  /*
   * Update visual preview.
   */

  function setPreview(
    background,
    text
  ) {

    if (!themePreview) {
      return;
    }


    themePreview.style.setProperty(
      '--preview-bg',
      background
    );


    themePreview.style.setProperty(
      '--preview-text',
      text
    );

  }



  /*
   * Hidden fields are what EmailJS receives.
   */

  function setThemeValues(
    name,
    background,
    text
  ) {

    if (themeHidden) {

      themeHidden.value =
        name;

    }


    if (backgroundColorField) {

      backgroundColorField.value =
        background.toUpperCase();

    }


    if (textColorField) {

      textColorField.value =
        text.toUpperCase();

    }

  }



  function clearThemeCards() {

    document
      .querySelectorAll(
        '.theme-option'
      )
      .forEach(
        function (option) {

          option.classList.remove(
            'selected'
          );

        }
      );

  }



  /*
   * =========================================================
   * CONTRAST
   * =========================================================
   */

  function hexToRgb(hex) {

    const clean =
      hex.replace('#', '');


    const value =
      parseInt(
        clean,
        16
      );


    return {

      r:
        (value >> 16)
        & 255,

      g:
        (value >> 8)
        & 255,

      b:
        value
        & 255

    };

  }



  function luminance(hex) {

    const rgb =
      hexToRgb(hex);


    const channels =
      [
        rgb.r,
        rgb.g,
        rgb.b
      ]
      .map(
        function (channel) {

          const value =
            channel / 255;


          return value <= 0.03928

            ? value / 12.92

            : Math.pow(
                (
                  value + 0.055
                ) / 1.055,
                2.4
              );

        }
      );


    return (
      0.2126 * channels[0] +
      0.7152 * channels[1] +
      0.0722 * channels[2]
    );

  }



  function getContrast(
    first,
    second
  ) {

    const firstLum =
      luminance(first);

    const secondLum =
      luminance(second);


    const lighter =
      Math.max(
        firstLum,
        secondLum
      );


    const darker =
      Math.min(
        firstLum,
        secondLum
      );


    return (
      lighter + 0.05
    ) / (
      darker + 0.05
    );

  }



  function isContrastValid(
    background,
    text
  ) {

    return (
      getContrast(
        background,
        text
      ) >= 4.5
    );

  }



  function updateContrast(
    background,
    text
  ) {

    if (!contrastStatus) {
      return;
    }


    const ratio =
      getContrast(
        background,
        text
      );


    if (
      ratio >= 4.5
    ) {

      contrastStatus.textContent =
        '✓ Kontrast je dobar.';


      contrastStatus.className =
        'contrast-status good';

    }

    else {

      contrastStatus.textContent =
        '⚠ Boje nemaju dovoljno dobar kontrast. Izaberite tamniji tekst ili tamniju pozadinu.';


      contrastStatus.className =
        'contrast-status bad';

    }

  }



  /*
   * =========================================================
   * PRESET COLORS
   * =========================================================
   */

  function applyPreset(
    radio
  ) {

    if (!radio) {
      return;
    }


    const background =
      radio.dataset.bg;


    const text =
      radio.dataset.text;


    setPreview(
      background,
      text
    );


    setThemeValues(
      radio.value,
      background,
      text
    );


    /*
     * Synchronise color pickers.
     */

    if (customBg) {

      customBg.value =
        background;

    }


    if (customText) {

      customText.value =
        text;

    }


    clearThemeCards();


    const option =
      radio.closest(
        '.theme-option'
      );


    if (option) {

      option.classList.add(
        'selected'
      );

    }


    updateContrast(
      background,
      text
    );

  }



  themeRadios.forEach(
    function (radio) {

      radio.addEventListener(
        'change',
        function () {

          if (
            radio.checked
          ) {

            applyPreset(
              radio
            );

          }

        }
      );

    }
  );



  /*
   * =========================================================
   * CUSTOM COLORS
   * =========================================================
   */

  function applyCustomColors() {

    if (
      !customBg ||
      !customText
    ) {
      return;
    }


    const background =
      customBg.value
        .toUpperCase();


    const text =
      customText.value
        .toUpperCase();


    /*
     * Remove preset selection.
     */

    themeRadios.forEach(
      function (radio) {

        radio.checked =
          false;

      }
    );


    clearThemeCards();


    setPreview(
      background,
      text
    );


    setThemeValues(
      'Custom',
      background,
      text
    );


    updateContrast(
      background,
      text
    );

  }



  if (customBg) {

    customBg.addEventListener(
      'input',
      applyCustomColors
    );

  }



  if (customText) {

    customText.addEventListener(
      'input',
      applyCustomColors
    );

  }



  /*
   * Default theme.
   */

  const initialTheme =
    document.querySelector(
      'input[name="theme_choice"]:checked'
    );


  if (initialTheme) {

    applyPreset(
      initialTheme
    );

  }



  /*
   * =========================================================
   * EMAILJS
   * =========================================================
   */

  let emailJsReady =
    false;



  function initializeEmailJS() {

    if (emailJsReady) {
      return true;
    }


    if (
      typeof emailjs ===
      'undefined'
    ) {

      console.warn(
        'EmailJS nije učitan.'
      );


      return false;

    }


    if (
      EMAILJS_PUBLIC_KEY ===
      'YOUR_PUBLIC_KEY'
    ) {

      return false;

    }


    emailjs.init({

      publicKey:
        EMAILJS_PUBLIC_KEY

    });


    emailJsReady =
      true;


    return true;

  }



  /*
   * =========================================================
   * STATUS
   * =========================================================
   */

  function clearStatus() {

    if (!formStatus) {
      return;
    }


    formStatus.textContent =
      '';


    formStatus.className =
      'form-status';

  }



  function showError(message) {

    if (!formStatus) {
      return;
    }


    formStatus.textContent =
      message;


    formStatus.className =
      'form-status error';

  }



  /*
   * =========================================================
   * FORM SUBMISSION
   * =========================================================
   */

  if (form) {

    form.addEventListener(
      'submit',

      async function (event) {

        event.preventDefault();


        clearStatus();



        /*
         * Honeypot.
         */

        const honeypot =
          form.querySelector(
            '[name="website_check"]'
          );


        if (
          honeypot &&
          honeypot.value.trim()
          !== ''
        ) {

          form.hidden =
            true;


          if (formSuccess) {

            formSuccess.hidden =
              false;

          }


          return;

        }



        /*
         * Browser validation.
         */

        if (
          !form.checkValidity()
        ) {

          form.reportValidity();


          return;

        }



        /*
         * Color validation.
         */

        const background =
          backgroundColorField
            ? backgroundColorField.value
            : '#1478FF';


        const text =
          textColorField
            ? textColorField.value
            : '#FFFFFF';


        if (
          !isContrastValid(
            background,
            text
          )
        ) {

          showError(
            'Izabrane boje nisu dovoljno čitljive. Promenite boju pozadine ili teksta.'
          );


          if (contrastStatus) {

            contrastStatus
              .scrollIntoView({

                behavior:
                  reducedMotion
                    ? 'auto'
                    : 'smooth',

                block:
                  'center'

              });

          }


          return;

        }



        /*
         * Timestamp.
         */

        if (submittedAt) {

          submittedAt.value =
            new Date()
              .toISOString();

        }



        /*
         * EmailJS configuration.
         */

        if (
          EMAILJS_PUBLIC_KEY ===
            'YOUR_PUBLIC_KEY' ||

          EMAILJS_SERVICE_ID ===
            'YOUR_SERVICE_ID' ||

          EMAILJS_TEMPLATE_ID ===
            'YOUR_TEMPLATE_ID'
        ) {

          showError(
            'Forma još nije povezana sa EmailJS servisom.'
          );


          return;

        }



        if (
          !initializeEmailJS()
        ) {

          showError(
            'Slanje trenutno nije dostupno. Pokušajte ponovo.'
          );


          return;

        }



        /*
         * Loading.
         */

        if (submitButton) {

          submitButton.disabled =
            true;


          submitButton.textContent =
            'Šaljemo zahtev...';

        }



        try {


          await emailjs.sendForm(

            EMAILJS_SERVICE_ID,

            EMAILJS_TEMPLATE_ID,

            form

          );



          /*
           * SUCCESS
           */

          form.reset();



          const defaultTheme =
            document.querySelector(
              'input[name="theme_choice"][value="Plava"]'
            );


          if (defaultTheme) {

            defaultTheme.checked =
              true;


            applyPreset(
              defaultTheme
            );

          }



          form.hidden =
            true;



          if (formSuccess) {

            formSuccess.hidden =
              false;


            formSuccess.scrollIntoView({

              behavior:
                reducedMotion
                  ? 'auto'
                  : 'smooth',

              block:
                'center'

            });

          }


        }

        catch (error) {


          console.error(
            'EmailJS error:',
            error
          );


          showError(
            'Došlo je do greške prilikom slanja. Molimo pokušajte ponovo.'
          );


        }

        finally {


          if (submitButton) {

            submitButton.disabled =
              false;


            submitButton.textContent =
              'Pošalji zahtev';

          }


        }

      }
    );

  }



  /*
   * =========================================================
   * YEAR
   * =========================================================
   */

  const year =
    document.getElementById(
      'year'
    );


  if (year) {

    year.textContent =
      new Date()
        .getFullYear();

  }

/*
 * =========================================================
 * SCROLL TO TOP
 * =========================================================
 */

const scrollTopButton =
  document.getElementById(
    'scroll-top'
  );


function updateScrollTopButton() {

  if (!scrollTopButton) {
    return;
  }


  scrollTopButton.classList.toggle(
    'visible',
    window.scrollY > 500
  );

}


window.addEventListener(
  'scroll',
  updateScrollTopButton,
  {
    passive: true
  }
);

updateScrollTopButton();

if (scrollTopButton) {

  scrollTopButton.addEventListener(
    'click',
    function () {

      window.scrollTo({

        top: 0,

        behavior:
          reducedMotion
            ? 'auto'
            : 'smooth'

      });

    }
  );

}

})();