(() => {
  const { FLIPBOOK_URL, GENIALLY_QUIZ_URL, categories, places, timeline, quizQuestions } =
    window.JEJAK_DATA;

  const SVG_NS = "http://www.w3.org/2000/svg";

  const ICON_PATHS = {
    arrow: [
      { tag: "path", d: "M4 12h15" },
      { tag: "path", d: "m13 6 6 6-6 6" },
    ],
    upRight: [
      { tag: "path", d: "M7 17 17 7" },
      { tag: "path", d: "M7 7h10v10" },
    ],
    book: [
      {
        tag: "path",
        d: "M12 7v14M3 18V5a2 2 0 0 1 2-2h3a4 4 0 0 1 4 4 4 4 0 0 1 4-4h3a2 2 0 0 1 2 2v13h-5a4 4 0 0 0-4 3 4 4 0 0 0-4-3z",
      },
    ],
    map: [
      { tag: "path", d: "m3 5 6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16M15 5v16" },
    ],
    pin: [
      { tag: "path", d: "M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" },
      { tag: "circle", cx: "12", cy: "10", r: "2.5" },
    ],
    search: [
      { tag: "circle", cx: "10.8", cy: "10.8", r: "6.8" },
      { tag: "path", d: "m16 16 4.5 4.5" },
    ],
    close: [{ tag: "path", d: "m6 6 12 12M18 6 6 18" }],
    check: [{ tag: "path", d: "m5 12 4 4L19 6" }],
    bulb: [
      {
        tag: "path",
        d: "M9 19h6m-5 3h4m-5-6c0-2-3-3-3-6a6 6 0 1 1 12 0c0 3-3 4-3 6z",
      },
    ],
    repeat: [
      { tag: "path", d: "M20 7v5h-5M4 17v-5h5" },
      { tag: "path", d: "M6 7a8 8 0 0 1 13-1l1 6M4 12l1 6a8 8 0 0 0 13-1" },
    ],
  };

  function createIcon(name, size = 18) {
    const svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("width", String(size));
    svg.setAttribute("height", String(size));
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "1.65");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");

    for (const shape of ICON_PATHS[name] || []) {
      const node = document.createElementNS(SVG_NS, shape.tag);
      for (const [attr, val] of Object.entries(shape)) {
        if (attr !== "tag") node.setAttribute(attr, val);
      }
      svg.appendChild(node);
    }
    return svg;
  }

  function el(tag, attrs = {}, ...children) {
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(attrs)) {
      if (value === undefined || value === null || value === false) continue;
      if (key === "className") {
        node.className = value;
      } else if (key === "textContent") {
        node.textContent = value;
      } else if (key === "style" && typeof value === "object") {
        Object.assign(node.style, value);
      } else if (key.startsWith("on") && typeof value === "function") {
        node.addEventListener(key.slice(2).toLowerCase(), value);
      } else if (value === true) {
        node.setAttribute(key, "");
      } else {
        node.setAttribute(key, String(value));
      }
    }
    for (const child of children.flat()) {
      if (child === undefined || child === null || child === false) continue;
      node.appendChild(typeof child === "string" ? document.createTextNode(child) : child);
    }
    return node;
  }

  /* 1. Navigation current-location highlight */
  function initNavigation() {
    const navLinks = Array.from(document.querySelectorAll(".main-nav a"));
    const syncActiveNav = () => {
      const current = window.location.hash.slice(1) || "beranda";
      for (const link of navLinks) {
        const target = link.getAttribute("href")?.slice(1);
        if (target === current) {
          link.setAttribute("aria-current", "location");
        } else {
          link.removeAttribute("aria-current");
        }
      }
    };
    syncActiveNav();
    window.addEventListener("hashchange", syncActiveNav);
  }

  /* 2. Explore places & detail dialog */
  function initExplore() {
    const searchInput = document.getElementById("place-search");
    const filtersEl = document.getElementById("place-filters");
    const countEl = document.getElementById("result-count");
    const gridContainer = document.getElementById("place-grid-container");
    const dialog = document.getElementById("place-dialog");

    let activeCategory = "Semua";
    let searchQuery = "";
    let lastTriggerButton = null;

    function openPlaceDialog(place, triggerEl) {
      lastTriggerButton = triggerEl || null;
      const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
        `${place.name}, Singaraja, Buleleng`
      )}`;

      const closeBtn = el(
        "button",
        {
          type: "button",
          className: "icon-button dialog-close",
          "aria-label": "Tutup detail",
          onClick: () => dialog.close(),
        },
        createIcon("close", 22)
      );

      const inner = el(
        "div",
        { className: "dialog-inner" },
        el("img", {
          className: "dialog-photo",
          src: place.image,
          alt: place.imageAlt,
          style: { objectPosition: place.position },
        }),
        closeBtn,
        el(
          "div",
          { className: "dialog-content" },
          el(
            "span",
            { className: "eyebrow section-kicker" },
            `${place.category} `,
            el("span"),
            ` FLIPBOOK HAL. ${place.page}`
          ),
          el("h2", { id: "place-dialog-title", textContent: place.name }),
          el("p", { className: "location" }, createIcon("pin", 16), ` ${place.location}`),
          el("p", { textContent: place.story }),
          el(
            "aside",
            { className: "observation" },
            createIcon("bulb", 18),
            el(
              "div",
              {},
              el("strong", { textContent: "Pertanyaan untuk diamati" }),
              el("p", { textContent: place.observation })
            )
          ),
          el(
            "div",
            { className: "dialog-actions" },
            el(
              "a",
              {
                className: "button button-primary",
                href: mapUrl,
                target: "_blank",
                rel: "noopener noreferrer",
              },
              createIcon("map", 17),
              " Buka peta ",
              createIcon("upRight", 16)
            ),
            el(
              "a",
              {
                className: "text-link",
                href: place.source.url,
                target: "_blank",
                rel: "noopener noreferrer",
              },
              "Baca sumber ",
              createIcon("upRight", 15)
            )
          ),
          el("p", {
            className: "source-note",
            textContent: `Sumber: ${place.source.name}`,
          })
        )
      );

      dialog.replaceChildren(inner);
      dialog.showModal();
    }

    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) {
        dialog.close();
      }
    });

    dialog.addEventListener("close", () => {
      if (lastTriggerButton && typeof lastTriggerButton.focus === "function") {
        lastTriggerButton.focus();
      }
      lastTriggerButton = null;
    });

    function renderFilters() {
      const buttons = categories.map((category) =>
        el("button", {
          type: "button",
          className: "filter",
          "aria-pressed": String(activeCategory === category),
          textContent: category,
          onClick: () => {
            activeCategory = category;
            renderFilters();
            renderPlaces();
          },
        })
      );
      filtersEl.replaceChildren(...buttons);
    }

    function renderPlaces() {
      const normalized = searchQuery.trim().toLocaleLowerCase("id");
      const filtered = places.filter((place) => {
        const matchesCategory = activeCategory === "Semua" || place.category === activeCategory;
        const searchable = `${place.name} ${place.location} ${place.category} ${place.summary}`.toLocaleLowerCase(
          "id"
        );
        return matchesCategory && searchable.includes(normalized);
      });

      countEl.textContent = `${filtered.length} dari ${places.length} tempat`;

      if (filtered.length === 0) {
        const empty = el(
          "div",
          { className: "empty-state" },
          createIcon("search", 28),
          el("h3", { textContent: "Tidak ada tempat yang cocok." }),
          el("p", { textContent: "Coba kata kunci lain atau tampilkan semua kategori." }),
          el("button", {
            type: "button",
            className: "button button-outline",
            textContent: "Tampilkan semua",
            onClick: () => {
              searchQuery = "";
              searchInput.value = "";
              activeCategory = "Semua";
              renderFilters();
              renderPlaces();
            },
          })
        );
        gridContainer.replaceChildren(empty);
        return;
      }

      const cards = filtered.map((place) => {
        const button = el(
          "button",
          {
            type: "button",
            className: "text-link card-link",
            "aria-label": `Baca cerita ${place.name}`,
            onClick: (e) => openPlaceDialog(place, e.currentTarget),
          },
          "Baca cerita ",
          createIcon("arrow", 17)
        );

        return el(
          "article",
          { className: "place-card" },
          el(
            "div",
            { className: "card-image" },
            el("img", {
              src: place.image,
              alt: place.imageAlt,
              loading: "lazy",
              style: { objectPosition: place.position },
            }),
            el("span", { className: "category-tag", textContent: place.category })
          ),
          el(
            "div",
            { className: "card-body" },
            el("p", { className: "location" }, createIcon("pin", 15), ` ${place.location}`),
            el("h3", { textContent: place.name }),
            el("p", { textContent: place.summary }),
            button
          )
        );
      });

      gridContainer.replaceChildren(el("div", { className: "place-grid" }, cards));
    }

    searchInput.addEventListener("input", (event) => {
      searchQuery = event.target.value;
      renderPlaces();
    });

    renderFilters();
    renderPlaces();
  }

  /* 3. Interactive Timeline */
  function initTimeline() {
    const eraOptionsEl = document.getElementById("era-options");
    const storyEl = document.getElementById("timeline-story");
    let activeIndex = 0;

    function render() {
      const buttons = timeline.map((item, idx) =>
        el("button", {
          type: "button",
          "aria-pressed": String(idx === activeIndex),
          textContent: item.era,
          onClick: () => {
            activeIndex = idx;
            render();
          },
        })
      );
      eraOptionsEl.replaceChildren(...buttons);

      const current = timeline[activeIndex];
      storyEl.replaceChildren(
        el("span", {
          className: "timeline-number",
          "aria-hidden": "true",
          textContent: String(activeIndex + 1).padStart(2, "0"),
        }),
        el(
          "div",
          {},
          el("p", { className: "eyebrow timeline-era", textContent: current.era }),
          el("h3", { textContent: current.title }),
          el("p", { textContent: current.description }),
          el(
            "a",
            {
              className: "text-link",
              href: current.source,
              target: "_blank",
              rel: "noopener noreferrer",
            },
            "Baca sumber ",
            createIcon("upRight", 16)
          )
        )
      );
    }

    render();
  }

  /* 4. Interactive Quiz */
  function initQuiz() {
    const panel = document.getElementById("quiz-panel");

    let status = "idle"; // "idle" | "running" | "done"
    let questionIndex = 0;
    let selectedChoice = null;
    let checked = false;
    let score = 0;

    function startQuiz() {
      questionIndex = 0;
      selectedChoice = null;
      checked = false;
      score = 0;
      status = "running";
      render(true);
    }

    function checkAnswer() {
      if (selectedChoice === null || checked) return;
      const current = quizQuestions[questionIndex];
      if (selectedChoice === current.answer) {
        score += 1;
      }
      checked = true;
      render(false);
    }

    function nextStep() {
      if (questionIndex === quizQuestions.length - 1) {
        status = "done";
      } else {
        questionIndex += 1;
        selectedChoice = null;
        checked = false;
      }
      render(true);
    }

    function createExternalQuizButton() {
      return el(
        "a",
        {
          href: GENIALLY_QUIZ_URL,
          target: "_blank",
          rel: "noopener noreferrer",
          className: "button button-outline",
        },
        "Buka kuis Genially ",
        createIcon("upRight", 16)
      );
    }

    function render(shouldFocusHeading) {
      if (status === "idle") {
        panel.replaceChildren(
          el(
            "div",
            { className: "quiz-ready" },
            el("span", { className: "quiz-icon" }, createIcon("bulb", 25)),
            el("h3", { textContent: "Kuis Jejak Sunda Kecil" }),
            el("p", {
              textContent: `${quizQuestions.length} pertanyaan pilihan ganda · Belajar tanpa batas waktu`,
            }),
            el(
              "div",
              { className: "quiz-done-actions" },
              el(
                "button",
                {
                  type: "button",
                  className: "button button-primary",
                  onClick: startQuiz,
                },
                "Mulai kuis ",
                createIcon("arrow", 17)
              ),
              createExternalQuizButton()
            )
          )
        );
        return;
      }

      if (status === "running") {
        const current = quizQuestions[questionIndex];
        const heading = el("h3", { tabindex: "-1", textContent: current.question });

        const optionButtons = current.choices.map((choice, idx) => {
          let resultAttr;
          if (checked) {
            if (idx === current.answer) resultAttr = "correct";
            else if (idx === selectedChoice) resultAttr = "incorrect";
          }

          return el(
            "button",
            {
              type: "button",
              "aria-pressed": String(selectedChoice === idx),
              disabled: checked,
              "data-result": resultAttr,
              onClick: () => {
                selectedChoice = idx;
                render(false);
              },
            },
            el("span", { textContent: String.fromCharCode(65 + idx) }),
            choice,
            checked && idx === current.answer ? createIcon("check", 16) : null
          );
        });

        const footerNodes = checked
          ? [
              el(
                "p",
                { className: "quiz-feedback", role: "status" },
                el("strong", {
                  textContent:
                    selectedChoice === current.answer ? "Jawaban tepat." : "Belum tepat.",
                }),
                ` ${current.explanation}`
              ),
              el(
                "button",
                {
                  type: "button",
                  className: "button button-primary",
                  onClick: nextStep,
                },
                questionIndex === quizQuestions.length - 1 ? "Lihat hasil " : "Soal selanjutnya ",
                createIcon("arrow", 16)
              ),
            ]
          : [
              el(
                "button",
                {
                  type: "button",
                  className: "button button-primary",
                  disabled: selectedChoice === null,
                  onClick: checkAnswer,
                },
                "Periksa jawaban ",
                createIcon("check", 16)
              ),
            ];

        panel.replaceChildren(
          el(
            "div",
            {},
            el(
              "div",
              { className: "quiz-progress" },
              el("span", {
                className: "eyebrow",
                textContent: `SOAL ${questionIndex + 1} DARI ${quizQuestions.length}`,
              }),
              el("progress", {
                "aria-label": "Kemajuan kuis",
                value: String(questionIndex + 1),
                max: String(quizQuestions.length),
              })
            ),
            heading,
            el(
              "div",
              {
                className: "quiz-options",
                role: "group",
                "aria-label": "Pilihan jawaban",
              },
              optionButtons
            ),
            footerNodes
          )
        );

        if (shouldFocusHeading) {
          heading.focus();
        }
        return;
      }

      const heading = el("h3", { tabindex: "-1", textContent: "Kuis selesai!" });
      const summaryText =
        score === quizQuestions.length
          ? "Semua jawaban tepat. Lanjutkan dengan pertanyaan pengamatan pada kartu situs."
          : `Kamu menjawab ${score} soal dengan tepat. Baca kembali cerita tempat bersejarah atau ulangi kuis untuk memperkuat pemahaman.`;

      panel.replaceChildren(
        el(
          "div",
          { className: "quiz-ready" },
          el(
            "span",
            { className: "score-badge" },
            String(score),
            el("small", { textContent: ` / ${quizQuestions.length}` })
          ),
          heading,
          el("p", { textContent: summaryText }),
          el(
            "div",
            { className: "quiz-done-actions" },
            el(
              "button",
              {
                type: "button",
                className: "button button-primary",
                onClick: startQuiz,
              },
              createIcon("repeat", 17),
              " Ulangi kuis"
            ),
            createExternalQuizButton(),
            el(
              "a",
              { href: "#jelajahi", className: "text-link" },
              "Kembali jelajahi ",
              createIcon("arrow", 16)
            )
          )
        )
      );

      if (shouldFocusHeading) {
        heading.focus();
      }
    }

    render(false);
  }

  /* 5. Flipbook Reader Toggle */
  function initFlipbook() {
    const toggleBtn = document.getElementById("flipbook-toggle");
    const reader = document.getElementById("flipbook-reader");
    let isOpen = false;

    function sync() {
      toggleBtn.setAttribute("aria-expanded", String(isOpen));
      toggleBtn.replaceChildren(
        createIcon("book", 17),
        isOpen ? " Tutup pembaca" : " Baca di sini"
      );

      if (isOpen) {
        reader.hidden = false;
        if (!reader.firstElementChild) {
          reader.appendChild(
            el("iframe", {
              className: "flipbook-frame",
              src: FLIPBOOK_URL,
              title: "Flipbook Singaraja dalam Cerita: Jejak Sunda Kecil",
              allowfullscreen: true,
            })
          );
        }
      } else {
        reader.hidden = true;
        reader.replaceChildren();
      }
    }

    toggleBtn.addEventListener("click", () => {
      isOpen = !isOpen;
      sync();
    });
  }

  initNavigation();
  initExplore();
  initTimeline();
  initQuiz();
  initFlipbook();
})();
