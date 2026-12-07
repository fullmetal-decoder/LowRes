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
    ]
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
    ]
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
    ]
  },
  "france": {
    "name": "France",
    "region": "Europe",
    "days": 6,
    "price": 1650,
    "cover": "Eiffel Tower",
    "about": "Cafes and museums in Paris, the gardens of Versailles, and an abbey on a tidal island in Normandy. Bring an appetite for bread, cheese, and pastry.",
    "spots": [
      {
        "name": "Louvre Museum, Paris",
        "wiki": "Louvre"
      },
      {
        "name": "Notre-Dame de Paris",
        "wiki": "Notre-Dame de Paris"
      },
      {
        "name": "Palace of Versailles",
        "wiki": "Palace of Versailles"
      },
      {
        "name": "Mont-Saint-Michel, Normandy",
        "wiki": "Mont-Saint-Michel"
      }
    ]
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
    ]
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
    ]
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
  var threshold = 40; // pixels scrolled before hiding

  function check() {
    if (window.scrollY > threshold) {
      header.classList.add("is-hidden");
    } else {
      header.classList.remove("is-hidden");
    }
  }

  window.addEventListener("scroll", check, { passive: true });
  check();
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
// 6. Destination cards: photo, price, and the popup window
//    (hover on desktop, tap on phones, focus with the keyboard)
// ----------------------------------------------------------
function setupDestinations() {
  var cards = document.querySelectorAll(".card[data-country]");
  if (!cards.length) return;

  var touchOnly = window.matchMedia("(hover: none)").matches;

  function closeAll() {
    cards.forEach(function (c) { c.classList.remove("open"); });
  }

  cards.forEach(function (card) {
    var c = COUNTRIES[card.dataset.country];
    if (!c) return;

    var price = "$" + c.price.toLocaleString("en-US");
    card.querySelector(".card-meta").textContent = c.days + " days from " + price;
    applyPhoto(card.querySelector(".card-art"), c.cover, 960);

    // Build the popup: two copies of the tiles so the scroll loops smoothly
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
        '<p class="popup-price">Estimated price: from <strong>' + price + "</strong> per person (" +
          c.days + " days, flights, hotel, and guide)</p>" +
      "</div>";
    card.appendChild(popup);

    // Load the spot photos the first time the popup opens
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

    // Phones have no hover, so a tap opens or closes the popup
    if (touchOnly) {
      card.addEventListener("click", function (e) {
        e.stopPropagation();
        var wasOpen = card.classList.contains("open");
        closeAll();
        if (!wasOpen) {
          card.classList.add("open");
          loadSpots();
        }
      });
    }
  });

  if (touchOnly) document.addEventListener("click", closeAll);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeAll();
  });
}
