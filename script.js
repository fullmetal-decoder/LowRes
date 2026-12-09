// ==========================================================
// Blue Horizon | script.js
// ==========================================================

// ----------------------------------------------------------
// Destination data. Change prices, text and tourist spots here.
// "cover" and each spot's "wiki" value is the Wikipedia article
// title used to fetch a free photo.
// ----------------------------------------------------------
var COUNTRIES = {
  "japan": {
    "name": "Japan",
    "region": "Asia",
    "days": 7,
    "price": 1450,
    "cover": "Mount Fuji",
    "about": "Ancient temples sit beside neon cities. Ride the bullet train from Tokyo to Kyoto, eat your way through street markets, and catch Mount Fuji on a clear day.",
    "spots": [
      {
        "name": "Fushimi Inari Shrine, Kyoto",
        "wiki": "Fushimi Inari-taisha"
      },
      {
        "name": "Shibuya Crossing, Tokyo",
        "wiki": "Shibuya Crossing"
      },
      {
        "name": "Arashiyama, Kyoto",
        "wiki": "Arashiyama"
      },
      {
        "name": "Kinkaku-ji, Kyoto",
        "wiki": "Kinkaku-ji"
      }
    ],
    "season": "March to May",
    "pkg": "Japan Classic"
  },
  "korea": {
    "name": "South Korea",
    "region": "Asia",
    "days": 6,
    "price": 1250,
    "cover": "Gyeongbokgung",
    "about": "Royal palaces, hanok villages, and K-pop energy in Seoul, plus beaches in Busan and a volcanic island in Jeju. The food alone is worth the flight.",
    "spots": [
      {
        "name": "Bukchon Hanok Village, Seoul",
        "wiki": "Bukchon Hanok Village"
      },
      {
        "name": "Namsan Seoul Tower",
        "wiki": "N Seoul Tower"
      },
      {
        "name": "Jeju Island",
        "wiki": "Jeju Island"
      },
      {
        "name": "Haeundae Beach, Busan",
        "wiki": "Haeundae Beach"
      }
    ],
    "season": "April to June, September to November",
    "pkg": "Korea Highlights"
  },
  "thailand": {
    "name": "Thailand",
    "region": "Asia",
    "days": 7,
    "price": 1050,
    "cover": "Wat Arun",
    "about": "Golden temples in Bangkok, mountain shrines in Chiang Mai, and island hopping in the Andaman Sea. Warm weather, friendly people, and very good street food.",
    "spots": [
      {
        "name": "Grand Palace, Bangkok",
        "wiki": "Grand Palace"
      },
      {
        "name": "Phi Phi Islands",
        "wiki": "Phi Phi Islands"
      },
      {
        "name": "Wat Phra That Doi Suthep, Chiang Mai",
        "wiki": "Wat Phra That Doi Suthep"
      },
      {
        "name": "Ayutthaya Historical Park",
        "wiki": "Ayutthaya Historical Park"
      }
    ],
    "season": "November to February",
    "pkg": "Thailand Escape"
  },
  "france": {
    "name": "France",
    "region": "Europe",
    "days": 6,
    "price": 1650,
    "cover": "Arc de Triomphe",
    "about": "Cafes and museums in Paris, the gardens of Versailles, and an abbey on a tidal island in Normandy. Bring an appetite for bread, cheese, and pastry.",
    "spots": [
      {
        "name": "Louvre Museum, Paris",
        "wiki": "Louvre"
      },
      {
        "name": "Eiffel Tower, Paris",
        "wiki": "Eiffel Tower"
      },
      {
        "name": "Palace of Versailles",
        "wiki": "Palace of Versailles"
      },
      {
        "name": "Mont-Saint-Michel, Normandy",
        "wiki": "Mont-Saint-Michel"
      }
    ],
    "season": "April to June, September to October",
    "pkg": "France Essentials"
  },
  "italy": {
    "name": "Italy",
    "region": "Europe",
    "days": 7,
    "price": 1750,
    "cover": "Colosseum",
    "about": "Ruins in Rome, canals in Venice, art in Florence, and cliffside towns on the Amalfi Coast. Every meal feels like an event.",
    "spots": [
      {
        "name": "Grand Canal, Venice",
        "wiki": "Grand Canal (Venice)"
      },
      {
        "name": "Florence Cathedral",
        "wiki": "Florence Cathedral"
      },
      {
        "name": "Leaning Tower of Pisa",
        "wiki": "Leaning Tower of Pisa"
      },
      {
        "name": "Amalfi Coast",
        "wiki": "Amalfi Coast"
      }
    ],
    "season": "April to June, September to October",
    "pkg": "Italy Grand Tour"
  },
  "spain": {
    "name": "Spain",
    "region": "Europe",
    "days": 6,
    "price": 1350,
    "cover": "Sagrada Família",
    "about": "Gaudí's wild architecture in Barcelona, Moorish palaces in Granada, and late-night tapas in Seville. Sunny days and long dinners.",
    "spots": [
      {
        "name": "Park Güell, Barcelona",
        "wiki": "Park Güell"
      },
      {
        "name": "Alhambra, Granada",
        "wiki": "Alhambra"
      },
      {
        "name": "Plaza de España, Seville",
        "wiki": "Plaza de España, Seville"
      },
      {
        "name": "Royal Palace of Madrid",
        "wiki": "Royal Palace of Madrid"
      }
    ],
    "season": "March to June, September to November",
    "pkg": "Spain Sun and Culture"
  }
};

// ----------------------------------------------------------
// Photos: looked up from Wikipedia (free to use, credited in the footer).
// If a photo cannot load, the colored gradient stays as the background.
// ----------------------------------------------------------
var photoCache = {};

function getPhoto(title) {
  if (!photoCache[title]) {
    var url = "https://en.wikipedia.org/api/rest_v1/page/summary/" +
      encodeURIComponent(title.replace(/ /g, "_"));
    photoCache[title] = fetch(url)
      .then(function (r) {
        if (!r.ok) throw new Error("page not found");
        return r.json();
      })
      .then(function (d) {
        var p = d.thumbnail || d.originalimage;
        return p ? p.source : null;
      })
      .catch(function () { return null; });
  }
  return photoCache[title];
}

function applyPhoto(el, title, width) {
  getPhoto(title).then(function (src) {
    if (!src) return;
    var big = src.replace(/\/\d+px-/, "/" + width + "px-");
    var img = new Image();
    img.onload = function () { el.style.setProperty("--img", 'url("' + big + '")'); };
    img.onerror = function () { el.style.setProperty("--img", 'url("' + src + '")'); };
    img.src = big;
  });
}

document.addEventListener("DOMContentLoaded", function () {
  setupHeaderHide();
  setupNav();
  setupSlider();
  setupDestinations();
  setupForm();
  setYear();
});

// ----------------------------------------------------------
// 1. Header disappears once you scroll, returns at the top
// ----------------------------------------------------------
function setupHeaderHide() {
  var header = document.getElementById("siteHeader");
  var nav = document.getElementById("mainNav");
  var lastY = window.scrollY;
  var hideafter = 80;
  var minMove = 6;
  var waiting = false;

  function update() {
    var y = window.scrollY;
    var menuOpen = nav && nav.classList.contains("open");

    if (y <= hideafter || menuOpen) {
      header.classList.remove("is-hidden");
      lastY = y;
    } else if (Math.abs(y - lastY) > minMove) {
      if (y > lastY) {
        header.classList.add("is-hidden");
      } else {
        header.classList.remove("is-hidden");
      }
      lastY = y;
    }
    waiting = false;
  }
  
  window.addEventListener("scroll", function () {
    if (!waiting) {
      waiting = true;
      requestAnimationFrame(update);
    }
  }, { passive: true });
  
  update(); // initial check in case the page is already scrolled
}

// ----------------------------------------------------------
// 2. Navigation: mobile menu + dropdown (click / touch / keyboard)
// ----------------------------------------------------------
function setupNav() {
  var toggle = document.getElementById("navToggle");
  var nav = document.getElementById("mainNav");
  var dropdownItem = document.querySelector(".has-dropdown");
  var dropdownBtn = document.querySelector(".dropdown-btn");

  toggle.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
  });

  dropdownBtn.addEventListener("click", function () {
    var open = dropdownItem.classList.toggle("open");
    dropdownBtn.setAttribute("aria-expanded", open);
  });

  // Close the dropdown when clicking anywhere else
  document.addEventListener("click", function (e) {
    if (!dropdownItem.contains(e.target)) {
      dropdownItem.classList.remove("open");
      dropdownBtn.setAttribute("aria-expanded", "false");
    }
  });

  // Close menus with Escape
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      dropdownItem.classList.remove("open");
      nav.classList.remove("open");
      dropdownBtn.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-expanded", "false");
    }
  });

  // Close the mobile menu after picking a link
  nav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

// ----------------------------------------------------------
// 3. Hero slider: slow auto-slide, dots, arrows, swipe
// ----------------------------------------------------------
function setupSlider() {
  var slider = document.getElementById("slider");
  if (!slider) return; // this page has no slider
  var track = document.getElementById("slides");
  var slides = track.children;
  var dotsBox = document.getElementById("dots");
  var prevBtn = document.getElementById("prevBtn");
  var nextBtn = document.getElementById("nextBtn");

  var AUTO_DELAY = 4000; // ms each slide stays (change this to go faster or slower)
  var current = 0;
  var timer = null;

  // Build one dot per slide
  var dots = [];
  for (var i = 0; i < slides.length; i++) {
    var dot = document.createElement("button");
    dot.className = "dot";
    dot.setAttribute("aria-label", "Go to slide " + (i + 1));
    dot.dataset.index = i;
    dot.addEventListener("click", function () {
      goTo(Number(this.dataset.index));
      restartAuto();
    });
    dotsBox.appendChild(dot);
    dots.push(dot);
  }

  function goTo(index) {
    // Wrap around at both ends
    current = (index + slides.length) % slides.length;
    track.style.transform = "translateX(-" + current * 100 + "%)";
    dots.forEach(function (d, i) {
      d.classList.toggle("active", i === current);
    });
  }

  function startAuto() {
    timer = setInterval(function () {
      goTo(current + 1);
    }, AUTO_DELAY);
  }

  function stopAuto() {
    clearInterval(timer);
  }

  function restartAuto() {
    stopAuto();
    startAuto();
  }

  prevBtn.addEventListener("click", function () {
    goTo(current - 1);
    restartAuto();
  });

  nextBtn.addEventListener("click", function () {
    goTo(current + 1);
    restartAuto();
  });

  // Pause while the mouse is over the slider
  slider.addEventListener("mouseenter", stopAuto);
  slider.addEventListener("mouseleave", startAuto);

  // Swipe support for phones
  var startX = 0;
  slider.addEventListener("touchstart", function (e) {
    startX = e.touches[0].clientX;
  }, { passive: true });

  slider.addEventListener("touchend", function (e) {
    var diff = e.changedTouches[0].clientX - startX;
    if (Math.abs(diff) > 50) {
      goTo(diff < 0 ? current + 1 : current - 1);
      restartAuto();
    }
  });

  // Skip auto-sliding if the visitor prefers reduced motion
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Hero photos
  Array.prototype.forEach.call(slides, function (slide) {
    var c = COUNTRIES[slide.dataset.country];
    if (c) applyPhoto(slide, c.cover, 1280);
  });

  goTo(0);
  if (!reduce) {
    startAuto();
  }
}

// ----------------------------------------------------------
// 4. Booking form: live traveler count + simple validation
// ----------------------------------------------------------
function setupForm() {
  var form = document.getElementById("bookingForm");
  if (!form) return; // this page has no form
  var range = document.getElementById("travelers");
  var output = document.getElementById("travelersOut");
  var message = document.getElementById("formMessage");

  range.addEventListener("input", function () {
    output.textContent = range.value;
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    var fields = form.querySelectorAll("[required]");
    var allGood = true;

    fields.forEach(function (field) {
      var empty = field.value.trim() === "";
      var badEmail = field.type === "email" && field.value.indexOf("@") === -1;
      var bad = empty || badEmail;
      field.classList.toggle("invalid", bad);
      if (bad) allGood = false;
    });

    if (!allGood) {
      message.textContent = "Please fill in every field with a valid value.";
      message.classList.add("error");
      return;
    }

    var name = document.getElementById("name").value.trim();
    var place = document.getElementById("destination").value;
    message.classList.remove("error");
    message.textContent = "Thanks, " + name + "! We got your request for " + place + ".";
    form.reset();
    output.textContent = range.value;
  });
}

// ----------------------------------------------------------
// 5. Footer year
// ----------------------------------------------------------
function setYear() {
  document.getElementById("year").textContent = new Date().getFullYear();
}

// ----------------------------------------------------------
// 6. Destination cards
//    Hover: small popup (scrolling photos + short description)
//    Click or tap: full-info window with price and everything else
//    Hero buttons and the Destinations menu open the same window
// ----------------------------------------------------------
function setupDestinations() {
  var cards = document.querySelectorAll(".card[data-country]");
  if (!cards.length) return;

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---- The full-info window (built once, filled each time it opens) ----
  var modal = document.createElement("dialog");
  modal.className = "modal";
  modal.setAttribute("aria-labelledby", "modalTitle");
  document.body.appendChild(modal);

  function openModal(id) {
    var c = COUNTRIES[id];
    if (!c) return;
    var price = "$" + c.price.toLocaleString("en-US");

    var tiles = "";
    var places = "";
    c.spots.forEach(function (s) {
      tiles += '<div class="popup-tile" data-wiki="' + s.wiki + '"><span>' + s.name + "</span></div>";
      places += "<li>" + s.name + "</li>";
    });

    modal.innerHTML =
      '<button class="modal-close" type="button" aria-label="Close">&times;</button>' +
      '<div class="popup-gallery" aria-hidden="true"><div class="popup-track">' + tiles + tiles + "</div></div>" +
      '<div class="modal-body">' +
        '<p class="popup-region">' + c.region + " | " + c.pkg + "</p>" +
        '<h2 id="modalTitle">' + c.name + "</h2>" +
        '<p class="modal-about">' + c.about + "</p>" +
        '<dl class="modal-facts">' +
          '<div><dt>Estimated price</dt><dd class="price">' + price + " <small>per person</small></dd></div>" +
          "<div><dt>Length of trip</dt><dd>" + c.days + " days</dd></div>" +
          "<div><dt>Best time to go</dt><dd>" + c.season + "</dd></div>" +
        "</dl>" +
        "<h3>Places you will see</h3>" +
        '<ul class="modal-list">' + places + "</ul>" +
        "<h3>Included in every package</h3>" +
        '<ul class="modal-list"><li>Round-trip flights</li><li>Hotel stays</li><li>A local guide</li></ul>' +
        '<div class="modal-actions"><button class="btn" type="button" data-book="' + id + '">Book this trip</button></div>' +
      "</div>";

    modal.querySelectorAll(".popup-tile").forEach(function (t) {
      applyPhoto(t, t.dataset.wiki, 640);
    });

    document.documentElement.classList.add("modal-open");
    if (typeof modal.showModal === "function") {
      if (!modal.open) modal.showModal();
    } else {
      modal.setAttribute("open", "");
    }
    modal.scrollTop = 0;
  }

  modal.addEventListener("click", function (e) {
    var bookBtn = e.target.closest("[data-book]");
    if (e.target === modal || e.target.closest(".modal-close")) {
      modal.close();
    } else if (bookBtn) {
      var c = COUNTRIES[bookBtn.dataset.book];
      modal.close();
      var select = document.getElementById("destination");
      if (select && c) select.value = c.name;
      var bookingSection = document.getElementById("book");
      if (bookingSection) bookingSection.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
    }
  });

  modal.addEventListener("close", function () {
    document.documentElement.classList.remove("modal-open");
    // Clear a link like index.html#japan so a refresh does not reopen it
    if (COUNTRIES[location.hash.slice(1)]) {
      history.replaceState(null, "", location.pathname + location.search);
    }
  });

  // ---- The cards ----
  cards.forEach(function (card) {
    var id = card.dataset.country;
    var c = COUNTRIES[id];
    if (!c) return;

    var price = "$" + c.price.toLocaleString("en-US");
    card.querySelector(".card-meta").textContent = c.days + " days from " + price;
    applyPhoto(card.querySelector(".card-art"), c.cover, 960);

    // Hover popup: scrolling photos and a short description (no price)
    var tiles = "";
    c.spots.forEach(function (s) {
      tiles += '<div class="popup-tile" data-wiki="' + s.wiki + '"><span>' + s.name + "</span></div>";
    });

    var popup = document.createElement("div");
    popup.className = "popup";
    popup.setAttribute("role", "group");
    popup.setAttribute("aria-label", "About " + c.name);
    popup.innerHTML =
      '<div class="popup-gallery" aria-hidden="true"><div class="popup-track">' + tiles + tiles + "</div></div>" +
      '<div class="popup-body">' +
        '<p class="popup-region">' + c.region + "</p>" +
        "<h4>" + c.name + "</h4>" +
        "<p>" + c.about + "</p>" +
        '<p class="popup-hint">Click for full details</p>' +
      "</div>";
    card.appendChild(popup);

    // Load the spot photos the first time the popup is shown
    var loaded = false;
    function loadSpots() {
      if (loaded) return;
      loaded = true;
      popup.querySelectorAll(".popup-tile").forEach(function (t) {
        applyPhoto(t, t.dataset.wiki, 640);
      });
    }
    card.addEventListener("mouseenter", loadSpots);
    card.addEventListener("focusin", loadSpots);

    // Click, tap, or Enter/Space opens the full window
    card.setAttribute("role", "button");
    card.setAttribute("aria-haspopup", "dialog");
    card.addEventListener("click", function () { openModal(id); });
    card.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openModal(id);
      }
    });
  });

  // Hero buttons and menu items (they carry data-open="japan" etc.)
  document.querySelectorAll("[data-open]").forEach(function (link) {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      openModal(link.dataset.open);
    });
  });

  // Arriving from another page with index.html#japan
  function openFromHash() {
    var id = location.hash.slice(1);
    if (COUNTRIES[id]) openModal(id);
  }
  window.addEventListener("hashchange", openFromHash);
  openFromHash();
}
