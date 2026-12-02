// Аккордеон часто задаваемых вопросов
const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {
  item.addEventListener("toggle", () => {
    if (!item.open) return;

    // Закрываем остальные открытые вопросы
    faqItems.forEach((otherItem) => {
      if (otherItem !== item) {
        otherItem.open = false;
      }
    });
  });
});

// Управление шапкой и мобильным меню
const header = document.querySelector(".header");

if (header) {
  const burger = header.querySelector(".header__burger");
  const burgerIcon = header.querySelector(".header__burger-icon");
  const navigation = header.querySelector(".header__nav");

  const mobileBreakpoint = window.matchMedia("(max-width: 991px)");

  let lastScrollY = Math.max(0, window.scrollY);

  const scrollThreshold = 8;
  const headerOffset = 100;

  // Скрытие шапки при прокрутке вниз
  window.addEventListener(
    "scroll",
    () => {
      const currentScrollY = Math.max(0, window.scrollY);

      // При открытом меню шапка всегда видна
      if (
        currentScrollY <= headerOffset ||
        header.classList.contains("header--menu-open")
      ) {
        header.classList.remove("header--hidden");
        lastScrollY = currentScrollY;
        return;
      }

      // Игнорируем незначительную прокрутку
      if (Math.abs(currentScrollY - lastScrollY) < scrollThreshold) {
        return;
      }

      header.classList.toggle("header--hidden", currentScrollY > lastScrollY);

      lastScrollY = currentScrollY;
    },
    { passive: true },
  );

  // Показываем шапку при навигации с клавиатуры
  header.addEventListener("focusin", () => {
    header.classList.remove("header--hidden");
  });

  // Управление мобильным меню
  if (burger && burgerIcon && navigation) {
    header.classList.add("header--menu-ready");

    // Изменение состояния меню
    function setMenuState(isOpen) {
      header.classList.toggle("header--menu-open", isOpen);

      burger.setAttribute("aria-expanded", String(isOpen));

      burger.setAttribute(
        "aria-label",
        isOpen ? "Закрыть меню" : "Открыть меню",
      );

      // Переключаем иконку
      burgerIcon.src = isOpen
        ? "../site/img/icons/close.svg"
        : "../site/img/icons/menu.svg";

      if (isOpen) {
        header.classList.remove("header--hidden");
      }
    }

    // Открытие и закрытие меню
    burger.addEventListener("click", () => {
      const isOpen = header.classList.contains("header--menu-open");

      setMenuState(!isOpen);
    });

    // Закрытие при выборе ссылки в шапке
    header.addEventListener("click", (event) => {
      if (event.target.closest("a")) {
        setMenuState(false);
      }
    });

    // Закрытие при нажатии за пределами шапки
    document.addEventListener("click", (event) => {
      if (!header.contains(event.target)) {
        setMenuState(false);
      }
    });

    // Закрытие клавишей Escape
    document.addEventListener("keydown", (event) => {
      if (
        event.key === "Escape" &&
        header.classList.contains("header--menu-open")
      ) {
        setMenuState(false);
        burger.focus();
      }
    });

    // Закрытие меню при переходе на десктоп
    mobileBreakpoint.addEventListener("change", (event) => {
      if (!event.matches) {
        setMenuState(false);
      }
    });
  }
}

// Универсальная форма заявки
const requestForm = document.querySelector("#request-form");

if (requestForm) {
  const serviceSelect = requestForm.querySelector("#request-service");

  const carField = requestForm.querySelector("#request-car-field");
  const carLabel = requestForm.querySelector("#request-car-label");
  const carInput = requestForm.querySelector("#request-car");

  const priceField = requestForm.querySelector("#request-price-field");
  const priceLabel = requestForm.querySelector("#request-price-label");
  const priceInput = requestForm.querySelector("#request-price");

  const messageLabel = requestForm.querySelector("#request-message-label");
  const messageInput = requestForm.querySelector("#request-message");

  const submitButton = requestForm.querySelector(".request-form__submit");
  const formStatus = requestForm.querySelector(".request-form__status");

  // Настройки полей для каждого направления
  const serviceSettings = {
    buyout: {
      showCar: true,
      showPrice: true,

      carLabel: "Марка, модель и год выпуска",
      carPlaceholder: "Например, Toyota Camry 2010",

      priceLabel: "Желаемая стоимость автомобиля",

      messageLabel: "Состояние автомобиля",
      messagePlaceholder: "Пробег, состояние, недостатки",
    },

    selection: {
      showCar: true,
      showPrice: true,

      carLabel: "Какой автомобиль ищете?",
      carPlaceholder: "Желаемые марки и модели",

      priceLabel: "Ваш бюджет",

      messageLabel: "Пожелания к автомобилю",
      messagePlaceholder: "Год выпуска, коробка, комплектация",
    },

    inspection: {
      showCar: true,
      showPrice: false,

      carLabel: "Ссылка на объявление или модель авто",
      carPlaceholder: "Ссылка на Дром или Авито",

      messageLabel: "Что необходимо проверить?",
      messagePlaceholder: "Дополнительная информация",
    },

    sale: {
      showCar: true,
      showPrice: true,

      carLabel: "Марка, модель и год выпуска",
      carPlaceholder: "Например, Lada Granta 2015",

      priceLabel: "Желаемая стоимость автомобиля",

      messageLabel: "Информация об автомобиле",
      messagePlaceholder: "Состояние, пробег, особенности",
    },

    other: {
      showCar: false,
      showPrice: false,

      messageLabel: "Ваш вопрос *",
      messagePlaceholder: "Расскажите, чем мы можем помочь",
    },
  };

  // Обновление формы при изменении услуги
  function updateRequestForm() {
    const settings = serviceSettings[serviceSelect.value];

    if (!settings) return;

    carField.hidden = !settings.showCar;
    carInput.disabled = !settings.showCar;

    priceField.hidden = !settings.showPrice;
    priceInput.disabled = !settings.showPrice;

    if (settings.showCar) {
      carLabel.textContent = settings.carLabel + (carInput.required ? " *" : "");
      carInput.placeholder = settings.carPlaceholder;
    }

    if (settings.showPrice) {
      priceLabel.textContent = settings.priceLabel;
    }

    messageLabel.textContent = requestForm.dataset.fixedService === "buyout"
      ? "Пробег, состояние и дополнительные сведения"
      : settings.messageLabel;
    messageInput.placeholder = settings.messagePlaceholder;

    messageInput.required = serviceSelect.value === "other";

    formStatus.textContent = "";
  }

  serviceSelect.addEventListener("change", () => {
    carInput.value = "";
    priceInput.value = "";
    messageInput.value = "";

    updateRequestForm();
  });

  // Проверка телефона на отдельных страницах услуг
  const phoneInput = requestForm.querySelector("#request-phone");

  function validateServicePhone() {
    if (!requestForm.dataset.fixedService || !phoneInput) {
      return true;
    }

    const value = phoneInput.value.trim();
    const digitCount = value.replace(/\D/g, "").length;
    const valid = /^\+?[\d\s()-]+$/.test(value) &&
      digitCount >= 10 && digitCount <= 15;

    phoneInput.setCustomValidity(valid ? "" : "Укажите корректный номер телефона.");
    if (valid) {
      phoneInput.removeAttribute("aria-invalid");
    } else {
      phoneInput.setAttribute("aria-invalid", "true");
    }

    return valid;
  }

  if (requestForm.dataset.fixedService && phoneInput) {
    phoneInput.addEventListener("input", () => {
      phoneInput.setCustomValidity("");
      phoneInput.removeAttribute("aria-invalid");
      formStatus.textContent = "";
    });
  }

  // Временная обработка формы без отправки на сервер
  requestForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!validateServicePhone()) {
      phoneInput.reportValidity();
      return;
    }

    formStatus.textContent =
      "Тестовый режим. Форма заполнена, данные не отправлены.";
  });

  // Первоначальная настройка формы
  updateRequestForm();

  // Разрешаем тестирование после подключения обработчиков
  submitButton.disabled = false;
}

// Кнопка возвращения к началу страницы
const scrollTopButton = document.querySelector(".footer__to-top");

if (scrollTopButton) {
  let lastScrollY = Math.max(0, window.scrollY);

  const scrollThreshold = 8;
  const showOffset = 500;

  window.addEventListener(
    "scroll",
    () => {
      const currentScrollY = Math.max(0, window.scrollY);

      // До нужной глубины прокрутки кнопку не показываем
      if (currentScrollY <= showOffset) {
        scrollTopButton.classList.remove("footer__to-top--visible");
        scrollTopButton.classList.add("footer__to-top--hidden");
        lastScrollY = currentScrollY;
        return;
      }

      // Игнорируем слишком мелкие движения
      if (Math.abs(currentScrollY - lastScrollY) < scrollThreshold) {
        return;
      }

      // Если прокрутка вниз — скрываем кнопку
      if (currentScrollY > lastScrollY) {
        scrollTopButton.classList.remove("footer__to-top--visible");
        scrollTopButton.classList.add("footer__to-top--hidden");
      } else {
        // Если прокрутка вверх — показываем кнопку
        scrollTopButton.classList.add("footer__to-top--visible");
        scrollTopButton.classList.remove("footer__to-top--hidden");
      }

      lastScrollY = currentScrollY;
    },
    { passive: true },
  );

  // Клик по кнопке
  scrollTopButton.addEventListener("click", () => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? "instant" : "smooth",
    });
  });
}

// Автоматическое обновление года в подвале
const currentYear = document.querySelector("#current-year");

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}

// Анимации появления элементов при прокрутке
function initRevealAnimations() {
  // Проверяем поддержку браузером и настройки пользователя
  if (!("IntersectionObserver" in window)) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  // Группы анимируемых элементов
  const revealGroups = [
    ".service-types__heading",
    ".service-type-card",
    ".service-benefits__content",
    ".service-benefit",
    ".service-details__heading",
    ".service-detail",
    ".service-details__offer",
    ".sale-option",
    ".buyout-types__heading",
    ".buyout-card",
    ".buyout-benefits__content",
    ".buyout-benefit",
    ".buyout-price__heading",
    ".price-factor",
    ".buyout-price__offer",
    ".services__heading",
    ".service-card",
    ".advantages__heading",
    ".advantage-card",
    ".cases__heading",
    ".cases__grid",
    ".process__heading",
    ".process-step",
    ".about__container",
    ".faq__heading, .faq__list",
    ".request__content, .request-form",
  ];

  // Наблюдатель за появлением элементов на экране
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        entry.target.classList.remove("reveal--pending");
        entry.target.classList.add("reveal--visible");

        // Анимация выполняется только один раз
        observer.unobserve(entry.target);
      });
    },
    {
      threshold: 0.05,
      rootMargin: "0px 0px -24px 0px",
    },
  );

  // Настраиваем элементы и задержки появления
  revealGroups.forEach((selector) => {
    const elements = document.querySelectorAll(selector);

    elements.forEach((element, index) => {
      // Ограничиваем максимальную задержку
      const delay = Math.min(index * 90, 270);

      element.style.setProperty("--reveal-delay", `${delay}ms`);

      element.classList.add("reveal--pending");

      revealObserver.observe(element);
    });
  });
}

// Инициализация анимаций
initRevealAnimations();

// Карусель автомобилей
function initCasesCarousel() {
  const section = document.querySelector(".cases");

  if (!section) return;

  const track = section.querySelector(".cases__grid");
  const controls = section.querySelector(".cases__controls");

  const prevButton = section.querySelector(".cases__arrow--prev");

  const nextButton = section.querySelector(".cases__arrow--next");

  if (!track || !controls || !prevButton || !nextButton) {
    return;
  }

  // Определяем ширину одной карточки с отступом
  function getScrollStep() {
    const card = track.querySelector(".case-card");

    if (!card) return 0;

    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;

    return card.getBoundingClientRect().width + gap;
  }

  // Обновляем доступность стрелок
  function updateControls() {
    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);

    const currentScroll = track.scrollLeft;

    // Скрываем управление, если все карточки помещаются
    controls.hidden = maxScroll <= 2;

    // Блокируем стрелку в начале списка
    prevButton.disabled = currentScroll <= 2;

    // Блокируем стрелку в конце списка
    nextButton.disabled = currentScroll >= maxScroll - 2;
  }

  // Прокрутка на одну карточку
  function scrollCards(direction) {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    track.scrollBy({
      left: getScrollStep() * direction,
      behavior: reducedMotion ? "instant" : "smooth",
    });
  }

  // Предыдущая карточка
  prevButton.addEventListener("click", () => {
    scrollCards(-1);
  });

  // Следующая карточка
  nextButton.addEventListener("click", () => {
    scrollCards(1);
  });

  // Обновляем стрелки после свайпа или прокрутки
  track.addEventListener("scroll", updateControls, { passive: true });

  // Обновляем управление при изменении ширины экрана
  window.addEventListener("resize", updateControls);

  // Следим за изменением размеров карусели
  if ("ResizeObserver" in window) {
    const resizeObserver = new ResizeObserver(updateControls);

    resizeObserver.observe(track);
  }

  // Следим за добавлением и удалением автомобилей
  if ("MutationObserver" in window) {
    const mutationObserver = new MutationObserver(updateControls);

    mutationObserver.observe(track, {
      childList: true,
    });
  }

  // Первоначальная настройка
  updateControls();
}

// Инициализация карусели
initCasesCarousel();
