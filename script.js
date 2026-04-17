/* =============================================
   PARIS LOUNGE — paris-script.js
   SPA Router · 7 Pages · Full Nightclub Experience
   ============================================= */

const EJS_PUBLIC_KEY  = "ns-lRFEs6kc2-THt4";
const EJS_SERVICE_ID  = "service_lj3fwhf";
const EJS_TEMPLATE_ID = "template_u0ncvp7";

/* =============================================
   EPL CLUBS DATA
   ============================================= */
const eplClubs = [
  { name: "Arsenal", abbr: "ARS", color: "#EF0107", bg: "#063672" },
  { name: "Chelsea", abbr: "CHE", color: "#034694", bg: "#034694" },
  { name: "Liverpool", abbr: "LIV", color: "#C8102E", bg: "#C8102E" },
  { name: "Man City", abbr: "MCI", color: "#6CABDD", bg: "#1c2c5b" },
  { name: "Man Utd", abbr: "MNU", color: "#DA291C", bg: "#FBE122" },
  { name: "Tottenham", abbr: "TOT", color: "#132257", bg: "#132257" },
  { name: "Newcastle", abbr: "NEW", color: "#241F20", bg: "#241F20" },
  { name: "Aston Villa", abbr: "AVL", color: "#670E36", bg: "#95BFE5" },
  { name: "West Ham", abbr: "WHU", color: "#7A263A", bg: "#7A263A" },
  { name: "Brighton", abbr: "BHA", color: "#0057B8", bg: "#0057B8" },
  { name: "Brentford", abbr: "BRE", color: "#e30613", bg: "#e30613" },
  { name: "Everton", abbr: "EVE", color: "#003399", bg: "#003399" },
  { name: "Fulham", abbr: "FUL", color: "#000000", bg: "#000000" },
  { name: "Crystal Pal.", abbr: "CRY", color: "#1B458F", bg: "#1B458F" },
  { name: "Wolves", abbr: "WOL", color: "#FDB913", bg: "#231f20" }
];

/* EPL teams for scrolling ticker */
const eplTickerTeams = [
  ...eplClubs,
  { name: "Nottm Forest", abbr: "NFO", color: "#DD0000", bg: "#DD0000" },
  { name: "Ipswich", abbr: "IPS", color: "#003087", bg: "#003087" },
  { name: "Leicester", abbr: "LEI", color: "#003090", bg: "#003090" },
  { name: "Southampton", abbr: "SOU", color: "#D71920", bg: "#D71920" },
  ...eplClubs
];

/* =============================================
   PAGE IMAGES
   ============================================= */
const imgs = {
  hero1:    "https://images.unsplash.com/photo-1566417713940-fe7c737a9ef2?w=1600&q=80",
  hero2:    "https://images.unsplash.com/photo-1571266028243-d220c6a5782c?w=1600&q=80",
  hero3:    "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=1600&q=80",
  hero4:    "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=1600&q=80",
  hero5:    "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1600&q=80",
  hero6:    "https://images.unsplash.com/photo-1506157786151-b8491531f063?w=1600&q=80",
  epl:      "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=900&q=80",
  nyama:    "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=900&q=80",
  fish:     "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=600&q=80",
  pork:     "https://images.unsplash.com/photo-1544025162-d76538d4fc2b?w=600&q=80",
  drinks:   "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=600&q=80",
  pool:     "https://images.unsplash.com/photo-1598023696416-0193a0bcd302?w=600&q=80",
  garden:   "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=900&q=80",
  crowd1:   "https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?w=600&q=80",
  crowd2:   "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=600&q=80",
  crowd3:   "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=600&q=80",
  crowd4:   "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=600&q=80",
  crowd5:   "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80",
  crowd6:   "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&q=80",
  dj1:      "https://images.unsplash.com/photo-1571266028243-d220c6a5782c?w=600&q=80",
  dj2:      "https://images.unsplash.com/photo-1574391884720-bbc3740c59d1?w=600&q=80",
  garden2:  "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=900&q=80",
  vip:      "https://images.unsplash.com/photo-1602080858428-57174f9431cf?w=600&q=80",
  cocktail: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=600&q=80",
  stage:    "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=600&q=80",
  celeb:    "https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=600&q=80",
};

/* =============================================
   HELPERS
   ============================================= */
function eplTickerHTML() {
  return eplTickerTeams.map(t => `
    <div class="epl-team">
      <div class="epl-team-color" style="background:${t.color};"></div>
      <span>${t.name}</span>
    </div>`).join('');
}

function eplClubsHTML() {
  return eplClubs.map(t => `
    <div class="epl-club-card">
      <div class="epl-club-badge" style="background:${t.bg};">${t.abbr}</div>
      <div class="epl-club-name">${t.name}</div>
    </div>`).join('');
}

function galleryImgsHTML(imgs_arr) {
  return imgs_arr.map((src,i) => `
    <div class="gallery-item${i===0?' wide tall':i===3?' tall':i===6?' wide':''}">
      <img src="${src}" alt="Paris Lounge gallery" loading="lazy" />
      <div class="gallery-item-overlay"><i class="fas fa-expand-alt"></i></div>
    </div>`).join('');
}

function socialFeedHTML() {
  const feedImgs = [imgs.crowd1,imgs.crowd2,imgs.crowd3,imgs.crowd4,imgs.crowd5,imgs.crowd6,
                    imgs.dj1,imgs.dj2,imgs.cocktail,imgs.garden2,imgs.stage,imgs.celeb];
  return feedImgs.map(src => `
    <div class="sfi">
      <img src="${src}" alt="@paris-lounge" loading="lazy" />
      <div class="sfi-overlay"><i class="fab fa-instagram"></i></div>
    </div>`).join('');
}

/* =============================================
   PAGES
   ============================================= */
const pages = {

  /* ==================== HOME ==================== */
  home: () => `
  <!-- HERO CAROUSEL -->
  <section class="hero">
    <div class="carousel-wrap">
      <canvas class="hero-particles" id="heroCanvas"></canvas>
      <div id="carTrack">

        <div class="car-slide active" style="background-image:url('${imgs.hero1}')">
          <div class="car-dim"></div>
          <div class="car-content">
            <div class="car-eyebrow"><i class="fas fa-map-marker-alt"></i> Mirema Drive · Nairobi · Open 24/7</div>
            <h1 class="car-title"><strong>PARIS</strong><em>LOUNGE</em></h1>
            <p class="car-sub">Nairobi's most iconic night destination. Where celebrities arrive, legends are made, and the night never ends.</p>
            <div class="car-actions">
              <a href="#" data-page="contact" class="btn-gold"><i class="fas fa-glass-cheers"></i> Reserve Your Table</a>
              <a href="#" data-page="events" class="btn-outline">Tonight's Events</a>
            </div>
          </div>
          <div class="car-slide-num">01</div>
        </div>

        <div class="car-slide" style="background-image:url('${imgs.hero2}')">
          <div class="car-dim"></div>
          <div class="car-content">
            <div class="car-eyebrow"><i class="fas fa-tv"></i> EPL Super Sunday · Big Screen · Every Weekend</div>
            <h1 class="car-title"><strong>EPL ON</strong><em>The Big Screen</em></h1>
            <p class="car-sub">Nairobi's best football viewing experience. Multiple massive screens, full stadium atmosphere, ice cold drinks — every Premier League match day.</p>
            <div class="car-actions">
              <a href="#" data-page="events" class="btn-gold"><i class="fas fa-futbol"></i> Match Day Schedule</a>
              <a href="https://wa.me/254794353535" target="_blank" class="btn-wa"><i class="fab fa-whatsapp"></i> Book Seats</a>
            </div>
          </div>
          <div class="car-slide-num">02</div>
        </div>

        <div class="car-slide" style="background-image:url('${imgs.hero3}')">
          <div class="car-dim"></div>
          <div class="car-content">
            <div class="car-eyebrow"><i class="fas fa-music"></i> Live DJs · Every Night · Different Vibe</div>
            <h1 class="car-title"><strong>AMAPIANO</strong><em>Sato Nights</em></h1>
            <p class="car-sub">Saturday nights at Paris are legendary. The hottest DJs, the deepest amapiano sets, and a crowd that knows how to move. Sherehe bila mwisho.</p>
            <div class="car-actions">
              <a href="#" data-page="events" class="btn-gold"><i class="fas fa-music"></i> DJ Schedule</a>
              <a href="#" data-page="contact" class="btn-outline">Reserve VIP</a>
            </div>
          </div>
          <div class="car-slide-num">03</div>
        </div>

        <div class="car-slide" style="background-image:url('${imgs.nyama}')">
          <div class="car-dim"></div>
          <div class="car-content">
            <div class="car-eyebrow"><i class="fas fa-drumstick-bite"></i> Nyama Choma · Fish · Pork · Best in Nairobi</div>
            <h1 class="car-title"><strong>NAIROBI'S</strong><em>Best Kitchen</em></h1>
            <p class="car-sub">Legendary nyama choma, fresh fish from Waka Lucy Hotel, the best pork in town. Real Nairobi flavours for a real Nairobi night.</p>
            <div class="car-actions">
              <a href="#" data-page="services" class="btn-gold"><i class="fas fa-utensils"></i> View Menu</a>
              <a href="https://wa.me/254794353535" target="_blank" class="btn-wa"><i class="fab fa-whatsapp"></i> Order Now</a>
            </div>
          </div>
          <div class="car-slide-num">04</div>
        </div>

        <div class="car-slide" style="background-image:url('${imgs.garden2}')">
          <div class="car-dim"></div>
          <div class="car-content">
            <div class="car-eyebrow"><i class="fas fa-leaf"></i> Garden Bar · VIP Sections · Pool Tables</div>
            <h1 class="car-title"><strong>GARDEN</strong><em>Paradise</em></h1>
            <p class="car-sub">Escape to our lush outdoor garden — fairy lights, fresh air, the perfect cocktail, and Nairobi's most photogenic nightlife backdrop.</p>
            <div class="car-actions">
              <a href="#" data-page="services" class="btn-gold"><i class="fas fa-tree"></i> Explore Spaces</a>
              <a href="#" data-page="contact" class="btn-outline">Private Events</a>
            </div>
          </div>
          <div class="car-slide-num">05</div>
        </div>

        <div class="car-slide" style="background-image:url('${imgs.hero5}')">
          <div class="car-dim"></div>
          <div class="car-content">
            <div class="car-eyebrow"><i class="fas fa-star"></i> Celebrity Appearances · VIP Nights · Peng Sundays</div>
            <h1 class="car-title"><strong>WHERE CELEBS</strong><em>Come to Play</em></h1>
            <p class="car-sub">From influencers to footballers — Paris Lounge is the go-to for Nairobi's who's who. Peng Sundays, celebrity appearances, and moments worth remembering.</p>
            <div class="car-actions">
              <a href="#" data-page="gallery" class="btn-gold"><i class="fas fa-camera"></i> See Gallery</a>
              <a href="#" data-page="events" class="btn-outline">This Weekend</a>
            </div>
          </div>
          <div class="car-slide-num">06</div>
        </div>

      </div>

      <div class="car-controls">
        <button class="car-ctrl" id="carPrev"><i class="fas fa-chevron-left"></i></button>
        <div class="car-dots" id="carDots">
          <span class="car-dot active"></span><span class="car-dot"></span><span class="car-dot"></span>
          <span class="car-dot"></span><span class="car-dot"></span><span class="car-dot"></span>
        </div>
        <button class="car-ctrl" id="carNext"><i class="fas fa-chevron-right"></i></button>
      </div>
      <div class="car-progress"><div class="car-prog-bar" id="carProgBar"></div></div>
    </div>
  </section>

  <!-- EPL TICKER -->
  <div class="epl-bar">
    <div class="epl-inner">
      <div class="epl-badge"><i class="fas fa-tv"></i> EPL LIVE</div>
      <div class="epl-teams-scroll">
        <div class="epl-teams-track">${eplTickerHTML()}</div>
      </div>
    </div>
  </div>

  <!-- QUICK PROMO STRIP -->
  <section style="background:var(--dark-mid);padding:50px 0;border-bottom:1px solid var(--border);">
    <div class="container">
      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:2rem;text-align:center;">
        <div class="fade-up" style="padding:1.5rem;border-right:1px solid var(--border);">
          <div style="font-size:2rem;color:var(--gold);margin-bottom:0.5rem;text-shadow:var(--glow-gold);">24/7</div>
          <div style="font-family:var(--font-head);font-size:0.6rem;font-weight:800;letter-spacing:0.25em;text-transform:uppercase;color:var(--text-muted);">Always Open</div>
        </div>
        <div class="fade-up" style="padding:1.5rem;border-right:1px solid var(--border);">
          <i class="fas fa-tv" style="font-size:2rem;color:var(--blue-mid);margin-bottom:0.5rem;display:block;"></i>
          <div style="font-family:var(--font-head);font-size:0.6rem;font-weight:800;letter-spacing:0.25em;text-transform:uppercase;color:var(--text-muted);">EPL Big Screens</div>
        </div>
        <div class="fade-up" style="padding:1.5rem;border-right:1px solid var(--border);">
          <i class="fas fa-music" style="font-size:2rem;color:var(--gold);margin-bottom:0.5rem;display:block;text-shadow:var(--glow-gold);"></i>
          <div style="font-family:var(--font-head);font-size:0.6rem;font-weight:800;letter-spacing:0.25em;text-transform:uppercase;color:var(--text-muted);">Live DJs Nightly</div>
        </div>
        <div class="fade-up" style="padding:1.5rem;">
          <i class="fas fa-map-marker-alt" style="font-size:2rem;color:var(--blue-mid);margin-bottom:0.5rem;display:block;"></i>
          <div style="font-family:var(--font-head);font-size:0.6rem;font-weight:800;letter-spacing:0.25em;text-transform:uppercase;color:var(--text-muted);">Mirema Drive, Nairobi</div>
        </div>
      </div>
    </div>
  </section>

  <!-- SERVICES PREVIEW -->
  <section class="services-section section">
    <div class="container">
      <div class="center-block">
        <div class="eyebrow">Experience Paris</div>
        <h2 class="display-title">Everything You Need for<br><em>The Perfect Night</em></h2>
        <p class="section-lead">From stadium-sized screens to garden serenity — Paris Lounge is Nairobi's complete night destination.</p>
      </div>
      <div class="services-grid">
        <div class="service-card featured fade-up">
          <div class="sc-num">01</div>
          <div class="sc-icon"><i class="fas fa-tv"></i></div>
          <h3>EPL Big Screen Viewing</h3>
          <p>Multiple massive screens. Stadium atmosphere. Every Premier League match. Super Sunday EPL nights that Nairobi talks about all week.</p>
        </div>
        <div class="service-card fade-up">
          <div class="sc-num">02</div>
          <div class="sc-icon"><i class="fas fa-drumstick-bite"></i></div>
          <h3>Nyama Choma — Best in Town</h3>
          <p>Slow-roasted, seasoned to perfection. Our nyama choma has earned the title — Nairobi's best, full stop. Served with kachumbari and ugali.</p>
        </div>
        <div class="service-card fade-up">
          <div class="sc-num">03</div>
          <div class="sc-icon"><i class="fas fa-fish"></i></div>
          <h3>Waka Lucy Fish</h3>
          <p>Premium fresh fish from the legendary Waka Lucy Hotel — tilapia and Nile perch, grilled and fried to golden perfection. Nairobi's finest fish experience.</p>
        </div>
        <div class="service-card featured fade-up">
          <div class="sc-num">04</div>
          <div class="sc-icon"><i class="fas fa-concierge-bell"></i></div>
          <h3>Pork — Nairobi's Best Spot</h3>
          <p>Tender, perfectly seasoned pork ribs and chops. When Nairobi wants pork done right, they come to Paris Lounge. Open 24 hours, always fresh.</p>
        </div>
        <div class="service-card fade-up">
          <div class="sc-num">05</div>
          <div class="sc-icon"><i class="fas fa-circle"></i></div>
          <h3>Pool Tables</h3>
          <p>Tournament-quality pool tables available 24/7. Whether you're a casual player or a serious hustler — rack 'em up and let the games begin.</p>
        </div>
        <div class="service-card fade-up">
          <div class="sc-num">06</div>
          <div class="sc-icon"><i class="fas fa-tree"></i></div>
          <h3>Garden Bar</h3>
          <p>Our stunning outdoor garden — fairy lights, fresh Nairobi air, comfortable seating, and the city's most photogenic backdrop. Perfect for private parties.</p>
        </div>
        <div class="service-card fade-up">
          <div class="sc-num">07</div>
          <div class="sc-icon"><i class="fas fa-cocktail"></i></div>
          <h3>Full Bar & Cocktails</h3>
          <p>From cold Tuskers to artisan cocktails — our bar is stocked and our bartenders are legendary. Every drink is an experience worth savouring.</p>
        </div>
        <div class="service-card featured fade-up">
          <div class="sc-num">08</div>
          <div class="sc-icon"><i class="fas fa-crown"></i></div>
          <h3>VIP Reservations</h3>
          <p>Exclusive VIP tables, bottle service, and private sections for birthdays, corporate events, and special occasions. Call 0794 353 535 to reserve.</p>
        </div>
        <div class="service-card fade-up">
          <div class="sc-num">09</div>
          <div class="sc-icon"><i class="fas fa-music"></i></div>
          <h3>Live DJ Performances</h3>
          <p>Different DJ, different energy, every night. From Dera Day reggae to Amapiano Saturday — the music never stops at Paris Lounge.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- EPL SECTION -->
  <section class="epl-section section">
    <div class="epl-bg-glow"></div>
    <div class="container">
      <div class="epl-main-grid">
        <div class="fade-up">
          <div class="epl-screen">
            <img src="assets/pl.jfif" alt="EPL on big screen at Paris Lounge" />
            <div class="epl-screen-overlay">
              <div class="epl-live-badge"><span class="live-dot"></span> LIVE · EPL SUPER SUNDAY</div>
            </div>
          </div>
        </div>
        <div class="epl-copy fade-up">
          <div class="eyebrow">Football · Every Weekend</div>
          <h2 class="display-title">EPL Super Sunday<br>at <em>Paris Lounge</em></h2>
          <p>Nairobi's number one football viewing spot. Paris Lounge brings the stadium to Mirema Drive — enormous screens, full surround sound, and a crowd that lives and breathes the Premier League.</p>
          <p>From the early kick-off to the late-night finish — every match is an event here. Book your seats early. It fills up fast.</p>
          <div class="epl-features">
            <div class="epl-feature"><i class="fas fa-tv"></i><span>Multiple massive HD screens strategically positioned</span></div>
            <div class="epl-feature"><i class="fas fa-volume-up"></i><span>Full surround sound — you'll feel every tackle</span></div>
            <div class="epl-feature"><i class="fas fa-beer"></i><span>Ice cold drinks delivered to your table</span></div>
            <div class="epl-feature"><i class="fas fa-drumstick-bite"></i><span>Full food menu available all match day</span></div>
            <div class="epl-feature"><i class="fas fa-star"></i><span>Celebrity appearances on big match days</span></div>
            <div class="epl-feature"><i class="fas fa-ticket-alt"></i><span>Group bookings — reserve your section now</span></div>
          </div>
          <div style="display:flex;gap:1rem;flex-wrap:wrap;margin-top:2rem;">
            <a href="https://wa.me/254794353535?text=Hello!%20I'd%20like%20to%20book%20seats%20for%20EPL%20at%20Paris%20Lounge." target="_blank" class="btn-gold"><i class="fab fa-whatsapp"></i> Reserve Match Day Seats</a>
          </div>
        </div>
      </div>
      <!-- EPL Club Logos -->
      <div style="margin-top:5rem;" class="center-block">
        <div class="eyebrow">All Teams. Every Match.</div>
        <h3 class="display-title" style="font-size:2rem;">We Screen Every <em>Premier League</em> Club</h3>
      </div>
      <div class="epl-clubs">${eplClubsHTML()}</div>
    </div>
  </section>

  <!-- FOOD PREVIEW -->
  <section style="background:var(--dark);padding:80px 0;">
    <div class="container">
      <div class="center-block" style="margin-bottom:4rem;">
        <div class="eyebrow">Kitchen · Bar · Garden</div>
        <h2 class="display-title">Real Nairobi <em>Flavours</em></h2>
        <p class="section-lead">From the grill to your table — Paris Lounge serves the food Nairobi craves. Open 24/7, always fresh, always legendary.</p>
      </div>
    </div>
    <div class="food-grid" style="max-width:1240px;margin:0 auto;padding:0 2rem;">
      <div class="food-card wide fade-up">
        <img src="${imgs.nyama}" alt="Nyama Choma" />
        <div class="food-overlay">
          <div class="food-tag">Signature Dish</div>
          <h3>Nyama Choma — Nairobi's Finest</h3>
          <p>Slow-roasted, seasoned beef and goat — our legendary nyama choma has no equal in Nairobi. Served with kachumbari and ugali.</p>
        </div>
      </div>
      <div class="food-card fade-up">
        <img src="${imgs.fish}" alt="Waka Lucy Fish" />
        <div class="food-overlay">
          <div class="food-tag">Waka Lucy Special</div>
          <h3>Fresh Fish</h3>
          <p>Direct from the legendary Waka Lucy Hotel — tilapia and Nile perch, grilled to golden perfection.</p>
          <div class="waka-badge"><i class="fas fa-award"></i> Waka Lucy Hotel · Best Fish in Nairobi</div>
        </div>
      </div>
      <div class="food-card fade-up">
        <img src="assets/pork.jfif" alt="Pork" />
        <div class="food-overlay">
          <div class="food-tag">Crowd Favourite</div>
          <h3>Pork — Best Spot in Town</h3>
          <p>Nairobi's most celebrated pork. Ribs, chops, crackling — perfectly cooked, every time, 24 hours a day.</p>
        </div>
      </div>
      <div class="food-card fade-up">
        <img src="${imgs.cocktail}" alt="Cocktails" />
        <div class="food-overlay">
          <div class="food-tag">Full Bar</div>
          <h3>Cocktails & Drinks</h3>
          <p>Artisan cocktails, premium spirits, cold Tuskers — our bar has everything for every mood and every moment.</p>
        </div>
      </div>
      <div class="food-card fade-up">
        <img src="${imgs.garden}" alt="Garden" />
        <div class="food-overlay">
          <div class="food-tag">Outdoor Garden</div>
          <h3>Garden Dining</h3>
          <p>Fairy lights, fresh air, beautiful ambiance — enjoy your meal in our stunning garden bar under the Nairobi sky.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- TESTIMONIALS / VIBE STRIP -->
  <section style="background:linear-gradient(180deg,var(--midnight) 0%,var(--dark-mid) 100%);padding:80px 0;border-top:1px solid var(--border);">
    <div class="container center-block">
      <div class="eyebrow">The Word on the Street</div>
      <h2 class="display-title">Nairobi Loves <em>Paris Lounge</em></h2>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:1.5rem;margin-top:3.5rem;">
        <div class="fade-up" style="background:var(--dark-card);border:1px solid var(--border);border-radius:var(--radius-lg);padding:2rem;border-top:2px solid var(--gold);">
          <div style="font-size:1.8rem;color:var(--gold);opacity:0.4;margin-bottom:0.75rem;">"</div>
          <p style="font-family:var(--font-display);font-size:1rem;font-style:italic;color:var(--text-dim);line-height:1.8;margin-bottom:1.5rem;">"Paris Lounge on EPL Super Sunday is unmatched in Nairobi. The screens are massive, the crowd energy is electric, and the nyama choma hits different. Best football venue in town — period."</p>
          <div style="display:flex;align-items:center;gap:0.75rem;">
            <div style="width:40px;height:40px;border-radius:50%;background:var(--blue);display:flex;align-items:center;justify-content:center;font-family:var(--font-head);font-size:0.85rem;font-weight:800;">KM</div>
            <div><strong style="display:block;font-family:var(--font-head);font-size:0.8rem;letter-spacing:0.05em;text-transform:uppercase;color:var(--white);">Kevin Masagara</strong><span style="font-size:0.75rem;color:var(--text-muted);">Manchester United Fan · Nairobi</span></div>
          </div>
        </div>
        <div class="fade-up" style="background:var(--dark-card);border:1px solid var(--border);border-radius:var(--radius-lg);padding:2rem;border-top:2px solid var(--blue-mid);">
          <div style="font-size:1.8rem;color:var(--blue-mid);opacity:0.5;margin-bottom:0.75rem;">"</div>
          <p style="font-family:var(--font-display);font-size:1rem;font-style:italic;color:var(--text-dim);line-height:1.8;margin-bottom:1.5rem;">"Amapiano Sato at Paris is always an event. The DJ was incredible, the vibe was immaculate, and the Waka Lucy fish was the best I've had in years. This place deserves every star — top club in Mirema."</p>
          <div style="display:flex;align-items:center;gap:0.75rem;">
            <div style="width:40px;height:40px;border-radius:50%;background:var(--blue-mid);display:flex;align-items:center;justify-content:center;font-family:var(--font-head);font-size:0.85rem;font-weight:800;">AN</div>
            <div><strong style="display:block;font-family:var(--font-head);font-size:0.8rem;letter-spacing:0.05em;text-transform:uppercase;color:var(--white);">Denno Decraze</strong><span style="font-size:0.75rem;color:var(--text-muted);">Regular · Mirema</span></div>
          </div>
        </div>
        <div class="fade-up" style="background:var(--dark-card);border:1px solid var(--border);border-radius:var(--radius-lg);padding:2rem;border-top:2px solid var(--gold);">
          <div style="font-size:1.8rem;color:var(--gold);opacity:0.4;margin-bottom:0.75rem;">"</div>
          <p style="font-family:var(--font-display);font-size:1rem;font-style:italic;color:var(--text-dim);line-height:1.8;margin-bottom:1.5rem;">"Peng Sundays at Paris Lounge are on another level. Came for a birthday and stayed until 6am. The garden is stunning, the pork was incredible, and the DJ had everyone on their feet all night. SHEREHE!"</p>
          <div style="display:flex;align-items:center;gap:0.75rem;">
            <div style="width:40px;height:40px;border-radius:50%;background:var(--gold);display:flex;align-items:center;justify-content:center;font-family:var(--font-head);font-size:0.85rem;font-weight:800;color:var(--midnight);">TK</div>
            <div><strong style="display:block;font-family:var(--font-head);font-size:0.8rem;letter-spacing:0.05em;text-transform:uppercase;color:var(--white);">Paps in the house</strong><span style="font-size:0.75rem;color:var(--text-muted);">VIP Regular · Nairobi CBD</span></div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- CTA BAND -->
  <section class="cta-band">
    <div class="cta-glow-left"></div>
    <div class="cta-glow-right"></div>
    <div class="container">
      <div class="cta-inner">
        <div class="cta-copy">
          <h2>The Night Awaits.<br><em>Paris Lounge.</em></h2>
          <p>Open 24/7 · Mirema Drive, Nairobi · Call 0794 353 535</p>
        </div>
        <div class="cta-btns">
          <a href="https://wa.me/254794353535?text=Hello%20Paris%20Lounge!%20I%27d%20like%20to%20make%20a%20reservation." target="_blank" class="btn-wa"><i class="fab fa-whatsapp"></i> WhatsApp Reservation</a>
          <a href="#" data-page="contact" class="btn-gold"><i class="fas fa-glass-cheers"></i> Book a Table</a>
        </div>
      </div>
    </div>
  </section>
  `,

  /* ==================== SERVICES ==================== */
  services: () => `
  <section class="page-hero" style="background-image:url('${imgs.garden2}')">
    <div class="ph-dim"></div><div class="ph-noise"></div>
    <div class="container ph-body">
      <div class="eyebrow">What We Offer</div>
      <h1 class="display-title" style="font-size:clamp(2.5rem,6vw,5rem);">The Full <em>Paris Experience</em></h1>
      <p class="section-lead" style="color:rgba(255,255,255,0.7);">Every craving satisfied. Every night, every day. Open 24/7 on Mirema Drive.</p>
      <div class="ph-breadcrumb"><a href="#" data-page="home">Home</a><i class="fas fa-chevron-right"></i><span>Services</span></div>
    </div>
  </section>

  <section class="services-section section">
    <div class="container">
      <div class="center-block" style="margin-bottom:4rem;">
        <div class="eyebrow">Everything At Paris</div>
        <h2 class="display-title">Nairobi's Most <em>Complete</em> Night Destination</h2>
        <p class="section-lead">Nine world-class offerings under one roof. Whatever your night calls for — Paris Lounge has it.</p>
      </div>
      <div class="services-grid">
        <div class="service-card featured fade-up"><div class="sc-num">01</div><div class="sc-icon"><i class="fas fa-tv"></i></div><h3>EPL Super Sunday</h3><p>Nairobi's ultimate football viewing. Massive HD screens, surround sound, cold drinks and match-day energy that rivals the stadium itself. Every EPL fixture, always live.</p></div>
        <div class="service-card fade-up"><div class="sc-num">02</div><div class="sc-icon"><i class="fas fa-drumstick-bite"></i></div><h3>Nyama Choma</h3><p>The gold standard for Nairobi nyama choma. Slow-roasted beef and goat, perfectly seasoned, served with kachumbari and chapati. Open 24 hours.</p></div>
        <div class="service-card fade-up"><div class="sc-num">03</div><div class="sc-icon"><i class="fas fa-fish"></i></div><h3>Waka Lucy Fish</h3><p>Exclusive partnership with the legendary Waka Lucy Hotel — bringing Nairobi's finest fresh tilapia and Nile perch to your table, grilled or fried to order.</p></div>
        <div class="service-card fade-up"><div class="sc-num">04</div><div class="sc-icon"><i class="fas fa-concierge-bell"></i></div><h3>Premium Pork</h3><p>Widely regarded as the best pork spot in Nairobi. Tender ribs, chops and crackling — fresh 24/7. Once you've had Paris pork, nothing else compares.</p></div>
        <div class="service-card featured fade-up"><div class="sc-num">05</div><div class="sc-icon"><i class="fas fa-tree"></i></div><h3>Garden Bar</h3><p>Our enchanting outdoor garden — fairy lights, lush greenery, comfortable lounge seating, and Nairobi's most Instagrammable nightlife backdrop. Perfect for private functions.</p></div>
        <div class="service-card fade-up"><div class="sc-num">06</div><div class="sc-icon"><i class="fas fa-circle"></i></div><h3>Pool Tables</h3><p>Professional quality pool tables, open 24/7. Great for groups, dates, and casual play. Challenge the regulars — if you dare.</p></div>
        <div class="service-card fade-up"><div class="sc-num">07</div><div class="sc-icon"><i class="fas fa-cocktail"></i></div><h3>Premium Bar</h3><p>Craft cocktails, premium spirits, fine wines, local and imported beers. Our bartenders know your order before you do. Drink in style.</p></div>
        <div class="service-card fade-up"><div class="sc-num">08</div><div class="sc-icon"><i class="fas fa-crown"></i></div><h3>VIP Sections</h3><p>Exclusive VIP tables with dedicated service, bottle packages and privacy screens. For birthdays, corporate events, or any night that deserves to be legendary.</p></div>
        <div class="service-card featured fade-up"><div class="sc-num">09</div><div class="sc-icon"><i class="fas fa-calendar-alt"></i></div><h3>Private Events</h3><p>Host your corporate party, birthday bash, album launch, or product activation at Paris Lounge. Full venue available for private hire. Call 0794 353 535.</p></div>
      </div>
    </div>
  </section>

  <section class="cta-band">
    <div class="cta-glow-left"></div><div class="cta-glow-right"></div>
    <div class="container"><div class="cta-inner">
      <div class="cta-copy"><h2>Reserve Your <em>Experience.</em></h2><p>Call 0794 353 535 or WhatsApp to make your reservation now.</p></div>
      <div class="cta-btns">
        <a href="https://wa.me/254794353535" target="_blank" class="btn-wa"><i class="fab fa-whatsapp"></i> WhatsApp Us</a>
        <a href="tel:+254794353535" class="btn-gold"><i class="fas fa-phone"></i> Call Now</a>
      </div>
    </div></div>
  </section>
  `,

  /* ==================== EVENTS ==================== */
  events: () => `
  <section class="page-hero" style="background-image:url('${imgs.hero3}')">
    <div class="ph-dim"></div><div class="ph-noise"></div>
    <div class="container ph-body">
      <div class="eyebrow">Weekly Schedule · DJs · Special Events</div>
      <h1 class="display-title" style="font-size:clamp(2.5rem,6vw,5rem);">Events at <em>Paris Lounge</em></h1>
      <p class="section-lead" style="color:rgba(255,255,255,0.7);">Different vibe, different DJ, every single night. Sherehe bila mwisho — the party never stops at Mirema Drive.</p>
      <div class="ph-breadcrumb"><a href="#" data-page="home">Home</a><i class="fas fa-chevron-right"></i><span>Events</span></div>
    </div>
  </section>

  <section class="events-section section">
    <div class="container">
      <div class="center-block" style="margin-bottom:1rem;">
        <div class="eyebrow">Weekly DJ Schedule</div>
        <h2 class="display-title">Seven Nights. <em>Seven Vibes.</em></h2>
        <p class="section-lead">Every night at Paris is its own experience. Find your night below.</p>
      </div>
      <div class="events-week-grid">
        <div class="day-card fade-up">
          <div class="day-name">Monday</div>
          <div class="day-date">MON</div>
          <div class="day-event-title">DERA DAY</div>
          <div class="day-event-tag tag-gold">Ladies' Night</div>
          <p class="day-desc">Nairobi's most iconic ladies' night. Ladies drink free on select packages. The best afrobeats, good vibes, and a crowd that knows how to have fun.</p>
          <div class="day-dj">
            <div class="dj-label">Resident DJ</div>
            <div class="dj-name">DJ Dera & Friends</div>
          </div>
        </div>
        <div class="day-card fade-up">
          <div class="day-name">Tuesday</div>
          <div class="day-date">TUE</div>
          <div class="day-event-title">REGGAE TUESDAY</div>
          <div class="day-event-tag tag-green">Reggae & Dancehall</div>
          <p class="day-desc">Slow down and vibe out. Pure reggae roots, dancehall riddims, and conscious selections from Nairobi's finest reggae DJs. Strictly vibes.</p>
          <div class="day-dj">
            <div class="dj-label">DJ On Decks</div>
            <div class="dj-name">DJ Rasta King</div>
          </div>
        </div>
        <div class="day-card fade-up">
          <div class="day-name">Wednesday</div>
          <div class="day-date">WED</div>
          <div class="day-event-title">MIDWEEK MADNESS</div>
          <div class="day-event-tag tag-blue">Mix & Mash</div>
          <p class="day-desc">Who said mid-week is boring? Afrobeats, hip-hop, bongo flava — a mixed bag of hits that keeps the dancefloor alive from 9pm till dawn.</p>
          <div class="day-dj">
            <div class="dj-label">Featured DJ</div>
            <div class="dj-name">DJ Kinetic</div>
          </div>
        </div>
        <div class="day-card fade-up">
          <div class="day-name">Thursday</div>
          <div class="day-date">THU</div>
          <div class="day-event-title">THROWBACK THURSDAY</div>
          <div class="day-event-tag tag-purple">Old School Hits</div>
          <p class="day-desc">The classics never die. R&B throwbacks, 2000s hip-hop, nostalgic afrobeats, and the songs that defined a generation. Come feel the nostalgia.</p>
          <div class="day-dj">
            <div class="dj-label">On The Ones & Twos</div>
            <div class="dj-name">DJ Flashback</div>
          </div>
        </div>
        <div class="day-card weekend fade-up">
          <div class="day-name">Friday</div>
          <div class="day-date">FRI</div>
          <div class="day-event-title">TGIF NIGHTS</div>
          <div class="day-event-tag tag-gold">Club Night · Big Energy</div>
          <p class="day-desc">Friday is sacred at Paris Lounge. The biggest crowd, the loudest music, celebrity sightings, and a night that goes until the sun comes up. Come early.</p>
          <div class="day-dj">
            <div class="dj-label">Headline DJ</div>
            <div class="dj-name">DJ Maestro X</div>
          </div>
        </div>
        <div class="day-card today weekend fade-up">
          <div class="day-name">Saturday</div>
          <div class="day-date">SAT</div>
          <div class="day-event-title">AMAPIANO SATO</div>
          <div class="day-event-tag tag-gold">🔥 Biggest Night</div>
          <p class="day-desc">Nairobi's hottest amapiano night. Log drums, piano chords, and a dancefloor that never sleeps. Saturday at Paris is a religion — join the congregation.</p>
          <div class="day-dj">
            <div class="dj-label">Star DJ</div>
            <div class="dj-name">DJ Amplified</div>
          </div>
        </div>
        <div class="day-card weekend fade-up">
          <div class="day-name">Sunday</div>
          <div class="day-date">SUN</div>
          <div class="day-event-title">CHILL MODE · KENYAN VIBES</div>
          <div class="day-event-tag tag-green">Peng Sunday + EPL</div>
          <p class="day-desc">EPL Super Sunday in the afternoon, then transition into Peng Sunday — Kenyan music, chill afrobeats, and the warmest Sunday vibes in Nairobi.</p>
          <div class="day-dj">
            <div class="dj-label">Sunday Selection</div>
            <div class="dj-name">DJ Loco Kenyan</div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- SPECIAL EVENTS -->
  <section style="background:var(--midnight);padding:80px 0;border-top:1px solid var(--border);">
    <div class="container">
      <div class="center-block" style="margin-bottom:3.5rem;">
        <div class="eyebrow">Special Recurring Events</div>
        <h2 class="display-title">The Events <em>Nairobi Talks About</em></h2>
      </div>
      <div class="special-events-grid">
        <div class="special-card fade-up">
          <img src="${imgs.epl}" alt="EPL Super Sunday" />
          <div class="special-overlay">
            <div class="special-tag"><i class="fas fa-tv"></i> Every Sunday</div>
            <h3>EPL Super Sunday</h3>
            <p>The Premier League in all its glory — on Paris Lounge's massive screens. Best seats in Nairobi. Book early, it fills up.</p>
          </div>
        </div>
        <div class="special-card fade-up">
          <img src="${imgs.crowd3}" alt="Peng Sundays" />
          <div class="special-overlay">
            <div class="special-tag"><i class="fas fa-star"></i> Peng Sundays</div>
            <h3>Peng Sunday Sessions</h3>
            <p>Kenyan music, celebrity appearances, outdoor garden vibes, and the most beautiful crowd in Nairobi. Sundays just hit different at Paris.</p>
          </div>
        </div>
        <div class="special-card fade-up">
          <img src="${imgs.crowd1}" alt="Celebrity Nights" />
          <div class="special-overlay">
            <div class="special-tag"><i class="fas fa-crown"></i> VIP Events</div>
            <h3>Celebrity Guest Nights</h3>
            <p>Nairobi's biggest names show up at Paris Lounge. Surprise appearances, live performances, and moments you'll screenshot forever.</p>
          </div>
        </div>
        <div class="special-card fade-up">
          <img src="${imgs.dj2}" alt="Amapiano Saturday" />
          <div class="special-overlay">
            <div class="special-tag"><i class="fas fa-music"></i> Every Saturday</div>
            <h3>Amapiano Sato</h3>
            <p>Nairobi's most celebrated amapiano night. The log drums don't stop until the morning birds start singing. Sato at Paris = legend.</p>
          </div>
        </div>
        <div class="special-card fade-up">
          <img src="${imgs.crowd4}" alt="Ladies Night" />
          <div class="special-overlay">
            <div class="special-tag"><i class="fas fa-venus"></i> Every Monday</div>
            <h3>Dera Day — Ladies' Night</h3>
            <p>The ladies of Nairobi own Monday night at Paris. Exclusive deals, curated music, and a vibe so good the fellas always show up too.</p>
          </div>
        </div>
        <div class="special-card fade-up">
          <img src="${imgs.garden}" alt="Private Events" />
          <div class="special-overlay">
            <div class="special-tag"><i class="fas fa-calendar-alt"></i> Book Anytime</div>
            <h3>Private Events & VIP Hire</h3>
            <p>Birthdays, corporate parties, album launches, product activations — hire Paris Lounge exclusively. Call 0794 353 535 to plan.</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="cta-band">
    <div class="cta-glow-left"></div><div class="cta-glow-right"></div>
    <div class="container"><div class="cta-inner">
      <div class="cta-copy"><h2>Tonight at <em>Paris Lounge.</em></h2><p>Open 24/7 · Reservations: 0794 353 535</p></div>
      <div class="cta-btns">
        <a href="https://wa.me/254794353535?text=Hello!%20I%27d%20like%20to%20reserve%20for%20tonight%20at%20Paris%20Lounge." target="_blank" class="btn-wa"><i class="fab fa-whatsapp"></i> Reserve Tonight</a>
        <a href="tel:+254794353535" class="btn-gold"><i class="fas fa-phone"></i> 0794 353 535</a>
      </div>
    </div></div>
  </section>
  `,

  /* ==================== GALLERY ==================== */
  gallery: () => `
  <section class="page-hero" style="background-image:url('${imgs.crowd2}')">
    <div class="ph-dim"></div><div class="ph-noise"></div>
    <div class="container ph-body">
      <div class="eyebrow">Moments · Memories · Madness</div>
      <h1 class="display-title" style="font-size:clamp(2.5rem,6vw,5rem);">The <em>Paris Gallery</em></h1>
      <p class="section-lead" style="color:rgba(255,255,255,0.7);">Real nights. Real vibes. Real Paris Lounge — captured in all its glory.</p>
      <div class="ph-breadcrumb"><a href="#" data-page="home">Home</a><i class="fas fa-chevron-right"></i><span>Gallery</span></div>
    </div>
  </section>

  <section class="gallery-section section">
    <div class="container">
      <div class="center-block" style="margin-bottom:3.5rem;">
        <div class="eyebrow">Photo Gallery</div>
        <h2 class="display-title">Nairobi's Most <em>Beautiful</em> Nights</h2>
        <p class="section-lead">Add more photos by uploading to the /assets/gallery/ folder. Each image slot is ready for real photography.</p>
      </div>
      <div class="gallery-grid">
        ${galleryImgsHTML([
          imgs.crowd1, imgs.hero1, imgs.nyama, imgs.crowd2, imgs.garden2, imgs.epl,
          imgs.crowd3, imgs.dj1, imgs.fish, imgs.crowd4, imgs.cocktail, imgs.dj2,
          imgs.celeb, imgs.crowd5, imgs.stage, imgs.pork, imgs.hero3, imgs.crowd6,
          imgs.garden, imgs.vip
        ])}
        <!-- Additional placeholder slots for client photos -->
        <div class="gallery-item gallery-placeholder"><i class="fas fa-camera"></i><span>Add Your Photo</span></div>
        <div class="gallery-item gallery-placeholder"><i class="fas fa-camera"></i><span>Add Your Photo</span></div>
        <div class="gallery-item gallery-placeholder"><i class="fas fa-camera"></i><span>Add Your Photo</span></div>
        <div class="gallery-item gallery-placeholder"><i class="fas fa-camera"></i><span>Add Your Photo</span></div>
      </div>
    </div>
  </section>

  <section class="cta-band">
    <div class="cta-glow-left"></div><div class="cta-glow-right"></div>
    <div class="container"><div class="cta-inner">
      <div class="cta-copy"><h2>Create Your Own <em>Memories.</em></h2><p>Follow @paris-lounge on Instagram and tag us in your photos.</p></div>
      <div class="cta-btns">
        <a href="https://www.instagram.com/parisloungeke" target="_blank" class="btn-gold"><i class="fab fa-instagram"></i> @paris-lounge</a>
        <a href="#" data-page="contact" class="btn-outline">Reserve a Table</a>
      </div>
    </div></div>
  </section>
  `,

  /* ==================== SOCIAL ==================== */
  social: () => `
  <section class="page-hero" style="background-image:url('${imgs.crowd2}')">
    <div class="ph-dim"></div><div class="ph-noise"></div>
    <div class="container ph-body">
      <div class="eyebrow">Follow the Sherehe Online</div>
      <h1 class="display-title" style="font-size:clamp(2.5rem,6vw,5rem);">Paris Lounge <em>Social</em></h1>
      <p class="section-lead" style="color:rgba(255,255,255,0.7);">We're everywhere you are. Follow, tag, share, and be part of the Paris Lounge story across all platforms.</p>
      <div class="ph-breadcrumb"><a href="#" data-page="home">Home</a><i class="fas fa-chevron-right"></i><span>Social Media</span></div>
    </div>
  </section>

  <section class="social-section section">
    <div class="container">
      <div class="center-block" style="margin-bottom:4rem;">
        <div class="eyebrow">Find Us Everywhere</div>
        <h2 class="display-title">Follow <em>Paris Lounge</em> — All Platforms</h2>
        <p class="section-lead">One handle across every platform: <strong style="color:var(--gold);">@paris-lounge</strong>. Follow, like, share and join 50,000+ Nairobi night lovers.</p>
      </div>
      <div class="social-platforms">
        <div class="social-platform-card insta fade-up">
          <div class="spc-icon insta"><i class="fab fa-instagram"></i></div>
          <div class="spc-name">Instagram</div>
          <div class="spc-handle">@paris-lounge</div>
          <div class="spc-desc">Behind-the-scenes content, event photos, celebrity moments, reels, and stories from Nairobi's most vibrant night venue.</div>
          <a href="https://www.instagram.com/parisloungeke" target="_blank" class="spc-follow"><i class="fab fa-instagram"></i> Follow on Instagram</a>
        </div>
        <div class="social-platform-card fb fade-up">
          <div class="spc-icon fb"><i class="fab fa-facebook-f"></i></div>
          <div class="spc-name">Facebook</div>
          <div class="spc-handle">Paris-Lounge</div>
          <div class="spc-desc">Event announcements, live streams, EPL match day updates, photo albums, and everything happening at Paris Lounge this week.</div>
          <a href="https://www.facebook.com/paris-lounge" target="_blank" class="spc-follow"><i class="fab fa-facebook-f"></i> Follow on Facebook</a>
        </div>
        <div class="social-platform-card tiktok fade-up">
          <div class="spc-icon tiktok"><i class="fab fa-tiktok"></i></div>
          <div class="spc-name">TikTok</div>
          <div class="spc-handle">@paris-lounge</div>
          <div class="spc-desc">The most viral nightlife content in Nairobi. DJ performances, crowd moments, food reveals, and the energy that makes Paris Lounge legendary.</div>
          <a href="https://www.tiktok.com/@paris-lounge" target="_blank" class="spc-follow"><i class="fab fa-tiktok"></i> Follow on TikTok</a>
        </div>
        <div class="social-platform-card yt fade-up">
          <div class="spc-icon yt"><i class="fab fa-youtube"></i></div>
          <div class="spc-name">YouTube</div>
          <div class="spc-handle">@paris-lounge</div>
          <div class="spc-desc">Full DJ sets, EPL Super Sunday highlights, event recaps, and the documentary series: "A Night at Paris Lounge — Nairobi."</div>
          <a href="https://www.youtube.com/@paris-lounge" target="_blank" class="spc-follow"><i class="fab fa-youtube"></i> Subscribe on YouTube</a>
        </div>
        <div class="social-platform-card tw fade-up">
          <div class="spc-icon tw"><i class="fab fa-x-twitter"></i></div>
          <div class="spc-name">X / Twitter</div>
          <div class="spc-handle">@paris-lounge</div>
          <div class="spc-desc">Live match commentary, EPL reactions, real-time event updates, and the hottest nightlife banter in Nairobi. Join the conversation.</div>
          <a href="https://twitter.com/paris-lounge" target="_blank" class="spc-follow"><i class="fab fa-x-twitter"></i> Follow on X</a>
        </div>
        <div class="social-platform-card snap fade-up">
          <div class="spc-icon snap"><i class="fab fa-snapchat"></i></div>
          <div class="spc-name">Snapchat</div>
          <div class="spc-handle">paris-lounge</div>
          <div class="spc-desc">Exclusive 24hr stories, backstage access, surprise drops, and the content that disappears by morning — just like the night itself.</div>
          <a href="https://www.snapchat.com/paris-lounge" target="_blank" class="spc-follow"><i class="fab fa-snapchat"></i> Add on Snapchat</a>
        </div>
      </div>
      <!-- Social Feed -->
      <div style="margin-top:4rem;" class="center-block">
        <div class="eyebrow">Latest from Instagram</div>
        <h3 class="display-title" style="font-size:2rem;">@paris-lounge <em>Feed</em></h3>
      </div>
      <div class="social-feed-grid" style="margin-top:2rem;">${socialFeedHTML()}</div>
      <div style="text-align:center;margin-top:2rem;">
        <a href="https://www.instagram.com/parisloungeke" target="_blank" class="btn-gold"><i class="fab fa-instagram"></i> Follow @paris-lounge</a>
      </div>
    </div>
  </section>
  `,

  /* ==================== TEAM ==================== */
  team: () => `
  <section class="page-hero" style="background-image:url('${imgs.garden2}')">
    <div class="ph-dim"></div><div class="ph-noise"></div>
    <div class="container ph-body">
      <div class="eyebrow">The People Behind the Magic</div>
      <h1 class="display-title" style="font-size:clamp(2.5rem,6vw,5rem);">The Paris <em>Team</em></h1>
      <p class="section-lead" style="color:rgba(255,255,255,0.7);">The brilliant minds, talented creatives, and dedicated professionals who make Paris Lounge Nairobi's most iconic night destination.</p>
      <div class="ph-breadcrumb"><a href="#" data-page="home">Home</a><i class="fas fa-chevron-right"></i><span>Team</span></div>
    </div>
  </section>

  <section class="team-section section">
    <div class="container">
      <div class="center-block" style="margin-bottom:4rem;">
        <div class="eyebrow">Our People</div>
        <h2 class="display-title">Meet the Legends <em>Behind Paris Lounge</em></h2>
        <p class="section-lead">From the Director's vision to the DJ's selection — every person at Paris is chosen for passion, skill, and commitment to excellence.</p>
      </div>
      <div class="team-grid">
        <div class="team-card director fade-up">
          <div class="team-img">
            <div class="team-img-placeholder"><i class="fas fa-user"></i><span>Upload Director Photo</span></div>
          </div>
          <div class="team-accent-bar"></div>
          <div class="team-body">
            <span class="team-role">Founder & Director</span>
            <h3>The Director</h3>
            <p>The visionary behind Paris Lounge — bringing Nairobi's best nightlife concept to Mirema Drive. Years of passion for hospitality, music, and creating unforgettable experiences for every guest who walks through our doors.</p>
            <div class="team-socials">
              <a href="https://www.instagram.com/parisloungeke" target="_blank"><i class="fab fa-instagram"></i></a>
              <a href="https://www.facebook.com/paris-lounge" target="_blank"><i class="fab fa-facebook-f"></i></a>
              <a href="https://twitter.com/paris-lounge" target="_blank"><i class="fab fa-x-twitter"></i></a>
            </div>
          </div>
        </div>
        <div class="team-card fade-up">
          <div class="team-img"><div class="team-img-placeholder"><i class="fas fa-user"></i><span>Upload Photo</span></div></div>
          <div class="team-accent-bar"></div>
          <div class="team-body"><span class="team-role">Marketing Director</span><h3>Marketing Lead</h3><p>The creative brain behind Paris Lounge's social strategy, brand identity, and the campaigns that keep Nairobi talking about us. Events, partnerships, influencer relations.</p><div class="team-socials"><a href="#"><i class="fab fa-instagram"></i></a><a href="#"><i class="fab fa-tiktok"></i></a></div></div>
        </div>
        <div class="team-card fade-up">
          <div class="team-img"><div class="team-img-placeholder"><i class="fas fa-user"></i><span>Upload Photo</span></div></div>
          <div class="team-accent-bar"></div>
          <div class="team-body"><span class="team-role">Brand Marketer</span><h3>Social Media Manager</h3><p>The person keeping @paris-lounge fired up across every platform. Content creation, community management, viral moments — the voice and face of Paris online.</p><div class="team-socials"><a href="#"><i class="fab fa-instagram"></i></a><a href="#"><i class="fab fa-tiktok"></i></a></div></div>
        </div>
        <div class="team-card fade-up">
          <div class="team-img"><div class="team-img-placeholder"><i class="fas fa-headphones-alt"></i><span>Upload DJ Photo</span></div></div>
          <div class="team-accent-bar"></div>
          <div class="team-body"><span class="team-role">Resident DJ · Saturday Nights</span><h3>DJ Amplified</h3><p>The heartbeat of Amapiano Sato nights. DJ Amplified's log drum selections and piano transitions have made Saturday at Paris the most anticipated night of Nairobi's week.</p><div class="team-socials"><a href="#"><i class="fab fa-instagram"></i></a><a href="#"><i class="fab fa-tiktok"></i></a><a href="#"><i class="fab fa-youtube"></i></a></div></div>
        </div>
        <div class="team-card fade-up">
          <div class="team-img"><div class="team-img-placeholder"><i class="fas fa-headphones-alt"></i><span>Upload DJ Photo</span></div></div>
          <div class="team-accent-bar"></div>
          <div class="team-body"><span class="team-role">Resident DJ · Friday Nights</span><h3>DJ Maestro X</h3><p>TGIF nights are his domain. DJ Maestro X reads the crowd like no other — from afrobeats to hip-hop to R&B, he builds energy from the first track to the last.</p><div class="team-socials"><a href="#"><i class="fab fa-instagram"></i></a><a href="#"><i class="fab fa-tiktok"></i></a></div></div>
        </div>
        <div class="team-card fade-up">
          <div class="team-img"><div class="team-img-placeholder"><i class="fas fa-headphones-alt"></i><span>Upload DJ Photo</span></div></div>
          <div class="team-accent-bar"></div>
          <div class="team-body"><span class="team-role">Resident DJ · Monday Ladies Night</span><h3>DJ Dera & Friends</h3><p>The king of Dera Day. His blend of afrobeats, dancehall, and Kenyan music makes Monday Paris Lounge's most talked-about ladies' night in Nairobi.</p><div class="team-socials"><a href="#"><i class="fab fa-instagram"></i></a><a href="#"><i class="fab fa-youtube"></i></a></div></div>
        </div>
        <div class="team-card fade-up">
          <div class="team-img"><div class="team-img-placeholder"><i class="fas fa-user-tie"></i><span>Upload Photo</span></div></div>
          <div class="team-accent-bar"></div>
          <div class="team-body"><span class="team-role">Events Coordinator</span><h3>Events Manager</h3><p>The logistical genius behind every flawless event at Paris Lounge. From VIP reservations to full venue hires — if it's happening at Paris, they made it happen.</p><div class="team-socials"><a href="#"><i class="fab fa-instagram"></i></a><a href="#"><i class="fas fa-envelope"></i></a></div></div>
        </div>
        <div class="team-card fade-up">
          <div class="team-img"><div class="team-img-placeholder"><i class="fas fa-utensils"></i><span>Upload Photo</span></div></div>
          <div class="team-accent-bar"></div>
          <div class="team-body"><span class="team-role">Head of Kitchen</span><h3>Executive Chef</h3><p>The artisan behind Paris Lounge's legendary nyama choma, pork, and fish dishes. Trained in hospitality and driven by pride — every plate that leaves our kitchen is a masterpiece.</p><div class="team-socials"><a href="#"><i class="fab fa-instagram"></i></a></div></div>
        </div>
      </div>
    </div>
  </section>

  <section class="cta-band">
    <div class="cta-glow-left"></div><div class="cta-glow-right"></div>
    <div class="container"><div class="cta-inner">
      <div class="cta-copy"><h2>Join the <em>Paris Family.</em></h2><p>Interested in working with us? Reach out to our team today.</p></div>
      <div class="cta-btns">
        <a href="https://wa.me/254794353535" target="_blank" class="btn-wa"><i class="fab fa-whatsapp"></i> Get in Touch</a>
        <a href="#" data-page="contact" class="btn-gold"><i class="fas fa-envelope"></i> Contact Us</a>
      </div>
    </div></div>
  </section>
  `,

  /* ==================== CONTACT ==================== */
  contact: () => `
  <section class="page-hero" style="background-image:url('${imgs.hero6}')">
    <div class="ph-dim"></div><div class="ph-noise"></div>
    <div class="container ph-body">
      <div class="eyebrow">Reservations · Enquiries · Private Events</div>
      <h1 class="display-title" style="font-size:clamp(2.5rem,6vw,5rem);">Reserve Your <em>Night</em></h1>
      <p class="section-lead" style="color:rgba(255,255,255,0.7);">Open 24/7 — no need to wait for the weekend. Paris Lounge is always ready for you.</p>
      <div class="ph-breadcrumb"><a href="#" data-page="home">Home</a><i class="fas fa-chevron-right"></i><span>Contact</span></div>
    </div>
  </section>

  <section class="contact-section section">
    <div class="container">
      <div class="contact-layout">
        <div class="contact-info-side fade-up">
          <div class="eyebrow">Find Us</div>
          <h3>Paris Lounge,<br><em>Mirema Drive</em></h3>
          <p>We're open 24 hours, 7 days a week. Walk in anytime, or call ahead for table reservations, VIP bookings, and private events. WhatsApp is the fastest way to reach us.</p>
          <div class="contact-detail-cards">
            <div class="cdc"><div class="cdc-icon green"><i class="fab fa-whatsapp"></i></div><div><strong>WhatsApp Reservations</strong><a href="https://wa.me/254794353535" target="_blank" style="color:#25d366;font-weight:700;">0794 353 535 — Message Now</a></div></div>
            <div class="cdc"><div class="cdc-icon"><i class="fas fa-phone"></i></div><div><strong>Reservations Line</strong><a href="tel:+254794353535">0794 353 535</a></div></div>
            <div class="cdc"><div class="cdc-icon gold"><i class="fas fa-map-marker-alt"></i></div><div><strong>Location</strong><span>Mirema Drive, Mirema, Nairobi, Kenya</span></div></div>
            <div class="cdc"><div class="cdc-icon"><i class="fas fa-clock"></i></div><div><strong>Opening Hours</strong><span>Open 24 Hours · 7 Days a Week · 365 Days a Year</span></div></div>
            <div class="cdc"><div class="cdc-icon"><i class="fab fa-instagram"></i></div><div><strong>Instagram</strong><a href="https://www.instagram.com/parisloungeke" target="_blank">@paris-lounge — DM Us</a></div></div>
          </div>
          <div class="contact-map">
            <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.7!2d36.8667!3d-1.2455!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMcKwMTQnNDMuOCJTIDM2wrA1MicwMC4xIkU!5e0!3m2!1sen!2ske" width="100%" height="240" style="border:0;display:block;filter:grayscale(0.4) invert(0.9) contrast(1.1);" allowfullscreen="" loading="lazy"></iframe>
          </div>
        </div>

        <div class="res-form-wrap fade-up">
          <div class="res-form-head">
            <h3>Make a <em>Reservation</em></h3>
            <p>Fill in your details and we'll confirm your booking within minutes.</p>
          </div>
          <form id="contactForm" onsubmit="return false;">
            <div class="form-row">
              <div class="form-group"><label>Full Name</label><input type="text" name="from_name" placeholder="Your name" required /></div>
              <div class="form-group"><label>Phone / WhatsApp</label><input type="tel" name="phone_number" placeholder="0700 000 000" required /></div>
            </div>
            <div class="form-group"><label>Email (Optional)</label><input type="email" name="from_email" placeholder="your@email.com" /></div>
            <div class="form-row">
              <div class="form-group"><label>Date</label><input type="date" name="event_date" /></div>
              <div class="form-group"><label>Occasion</label>
                <select name="service_interest">
                  <option value="">Select occasion</option>
                  <option>Table Reservation</option>
                  <option>VIP Table</option>
                  <option>Birthday Party</option>
                  <option>Corporate Event</option>
                  <option>Private Hire</option>
                  <option>EPL Match Day Seats</option>
                  <option>Amapiano Saturday</option>
                  <option>Peng Sunday</option>
                  <option>General Enquiry</option>
                </select>
              </div>
            </div>
            <div class="form-row">
              <div class="form-group"><label>Number of Guests</label>
                <select name="group_size">
                  <option value="">How many guests?</option>
                  <option>1–5 People</option>
                  <option>6–15 People</option>
                  <option>16–30 People</option>
                  <option>30–50 People</option>
                  <option>50+ People</option>
                </select>
              </div>
              <div class="form-group"><label>Preferred Time</label>
                <select name="preferred_time">
                  <option value="">Select time</option>
                  <option>Afternoon (12pm–6pm)</option>
                  <option>Evening (6pm–10pm)</option>
                  <option>Night (10pm–2am)</option>
                  <option>Late Night (2am–6am)</option>
                  <option>Open 24/7 — Flexible</option>
                </select>
              </div>
            </div>
            <div class="form-group"><label>Special Requests</label><textarea name="project_desc" rows="4" placeholder="VIP requirements, birthday messages, décor, DJ requests..."></textarea></div>
            <button type="submit" class="btn-gold form-submit" id="cfBtn"><span id="cfTxt">Send Reservation</span> <i class="fas fa-glass-cheers"></i></button>
            <div id="formSuccess" class="form-success"><i class="fas fa-check-circle"></i> Reservation received! We'll WhatsApp you to confirm within minutes. See you at Paris Lounge!</div>
          </form>
        </div>
      </div>
    </div>
  </section>
  `
};

/* =============================================
   SPA ROUTER
   ============================================= */
let currentPage = 'home';
function navigateTo(page) {
  if (!pages[page]) page = 'home';
  currentPage = page;
  const app = document.getElementById('app');
  app.style.opacity = '0';
  setTimeout(() => {
    app.innerHTML = pages[page]();
    app.style.opacity = '1';
    window.scrollTo({ top: 0, behavior: 'smooth' });
    initPage();
    updateNav(page);
  }, 200);
}
function updateNav(page) {
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.classList.toggle('active-link', a.dataset.page === page);
  });
}

/* =============================================
   INIT PAGE
   ============================================= */
function initPage() {
  document.querySelectorAll('#app [data-page]').forEach(el => {
    el.addEventListener('click', e => { e.preventDefault(); navigateTo(el.dataset.page); closeMenu(); });
  });
  initFade();
  initCounters();
  if (currentPage === 'home') { initCarousel(); initParticles(); }
  if (currentPage === 'contact') initForm();
}

/* =============================================
   CAROUSEL
   ============================================= */
function initCarousel() {
  const track  = document.getElementById('carTrack');
  if (!track) return;
  const slides = track.querySelectorAll('.car-slide');
  const dots   = document.querySelectorAll('.car-dot');
  const prog   = document.getElementById('carProgBar');
  let cur = 0, timer, DUR = 5000;

  function goTo(idx) {
    slides[cur].classList.remove('active'); dots[cur].classList.remove('active');
    cur = (idx + slides.length) % slides.length;
    slides[cur].classList.add('active'); dots[cur].classList.add('active');
    resetProg();
  }
  function resetProg() {
    if (!prog) return;
    prog.style.transition = 'none'; prog.style.width = '0%';
    requestAnimationFrame(() => requestAnimationFrame(() => {
      prog.style.transition = `width ${DUR}ms linear`; prog.style.width = '100%';
    }));
  }
  function start() { timer = setInterval(() => goTo(cur + 1), DUR); }

  document.getElementById('carNext')?.addEventListener('click', () => { clearInterval(timer); goTo(cur + 1); start(); });
  document.getElementById('carPrev')?.addEventListener('click', () => { clearInterval(timer); goTo(cur - 1); start(); });
  dots.forEach((d, i) => d.addEventListener('click', () => { clearInterval(timer); goTo(i); start(); }));

  let tx = 0;
  track.addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend', e => {
    const diff = tx - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) { clearInterval(timer); goTo(cur + (diff > 0 ? 1 : -1)); start(); }
  });

  resetProg(); start();
}

/* =============================================
   PARTICLES
   ============================================= */
function initParticles() {
  const canvas = document.getElementById('heroCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  function resize() { canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight; }
  resize();
  window.addEventListener('resize', resize);

  const particles = Array.from({length: 60}, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 1.5 + 0.3,
    vx: (Math.random() - 0.5) * 0.4,
    vy: -Math.random() * 0.6 - 0.1,
    alpha: Math.random() * 0.6 + 0.1,
    color: Math.random() > 0.6 ? '#f5c518' : '#1a3aff'
  }));

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color + Math.floor(p.alpha * 255).toString(16).padStart(2,'0');
      ctx.fill();
      p.x += p.vx; p.y += p.vy; p.alpha -= 0.001;
      if (p.alpha <= 0 || p.y < -5) {
        p.y = canvas.height + 5; p.x = Math.random() * canvas.width;
        p.alpha = Math.random() * 0.6 + 0.1;
      }
    });
    requestAnimationFrame(draw);
  }
  draw();
}

/* =============================================
   CONTACT FORM
   ============================================= */
function initForm() {
  (function(){ emailjs.init(EJS_PUBLIC_KEY); })();
  const form = document.getElementById('contactForm');
  const suc  = document.getElementById('formSuccess');
  if (!form) return;
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    const btn = document.getElementById('cfBtn');
    const txt = document.getElementById('cfTxt');
    txt.innerText = 'Sending...'; btn.disabled = true; btn.style.opacity = '0.7';
    emailjs.sendForm(EJS_SERVICE_ID, EJS_TEMPLATE_ID, this).then(() => {
      suc.style.display = 'block'; txt.innerText = 'Confirmed!'; form.reset();
      setTimeout(() => { suc.style.display = 'none'; txt.innerText = 'Send Reservation'; btn.disabled = false; btn.style.opacity = '1'; }, 6000);
    }, () => {
      alert('WhatsApp us directly: 0794 353 535');
      txt.innerText = 'Send Reservation'; btn.disabled = false; btn.style.opacity = '1';
    });
  });
}

/* =============================================
   FADE ANIMATIONS
   ============================================= */
function initFade() {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); obs.unobserve(entry.target); }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -36px 0px' });

  document.querySelectorAll('.fade-up, .fade-in').forEach((el, i) => {
    el.style.transitionDelay = `${(i % 5) * 65}ms`; obs.observe(el);
  });

  const auto = ['.service-card','.day-card','.special-card','.food-card','.gallery-item',
                '.social-platform-card','.sfi','.team-card','.cdc','.epl-club-card','.partner-chip'];
  auto.forEach(sel => {
    document.querySelectorAll(sel).forEach((el, i) => {
      if (!el.classList.contains('fade-up')) { el.classList.add('fade-up'); el.style.transitionDelay = `${i * 50}ms`; obs.observe(el); }
    });
  });
}

/* =============================================
   COUNTERS
   ============================================= */
function initCounters() {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.dataset.counted) {
        entry.target.dataset.counted = '1';
        const target = parseInt(entry.target.dataset.target);
        const step = target / (2000 / 16); let cur = 0;
        const t = setInterval(() => {
          cur += step;
          if (cur >= target) { entry.target.textContent = target.toLocaleString(); clearInterval(t); }
          else entry.target.textContent = Math.floor(cur).toLocaleString();
        }, 16);
      }
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('.counter').forEach(el => obs.observe(el));
}

/* =============================================
   FOOTER STARS
   ============================================= */
function initStars() {
  const container = document.getElementById('footerStars');
  if (!container) return;
  for (let i = 0; i < 30; i++) {
    const s = document.createElement('div');
    s.className = 'star';
    const size = Math.random() * 2 + 0.5;
    s.style.cssText = `width:${size}px;height:${size}px;left:${Math.random()*100}%;top:${Math.random()*100}%;animation-delay:${Math.random()*3}s;animation-duration:${2+Math.random()*3}s;`;
    container.appendChild(s);
  }
}

/* =============================================
   NAVBAR
   ============================================= */
function closeMenu() { document.getElementById('navLinks').classList.remove('open'); resetHam(); }
function resetHam() {
  const s = document.getElementById('hamburger').querySelectorAll('span');
  s[0].style.transform = ''; s[1].style.opacity = ''; s[2].style.transform = '';
}

document.addEventListener('DOMContentLoaded', () => {
  const navbar = document.getElementById('navbar');
  const topbar = document.getElementById('topbar');

  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY > 80;
    navbar.classList.toggle('scrolled', scrolled);
    if (topbar) topbar.style.transform = scrolled ? 'translateY(-100%)' : 'translateY(0)';
  }, { passive: true });

  const burger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  burger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    const s = burger.querySelectorAll('span');
    const isOpen = navLinks.classList.contains('open');
    s[0].style.transform = isOpen ? 'rotate(45deg) translate(5px, 5px)' : '';
    s[1].style.opacity   = isOpen ? '0' : '';
    s[2].style.transform = isOpen ? 'rotate(-45deg) translate(5px, -5px)' : '';
  });

  navLinks.querySelectorAll('a[data-page]').forEach(a => {
    a.addEventListener('click', e => { e.preventDefault(); navigateTo(a.dataset.page); closeMenu(); });
  });

  document.querySelectorAll('[data-page]').forEach(el => {
    if (el.closest('#app') || el.closest('#navLinks')) return;
    el.addEventListener('click', e => { e.preventDefault(); navigateTo(el.dataset.page); });
  });

  document.getElementById('siteFooter').querySelectorAll('a[data-page]').forEach(a => {
    a.addEventListener('click', e => { e.preventDefault(); navigateTo(a.dataset.page); });
  });

  document.getElementById('app').style.transition = 'opacity 0.2s ease';
  initStars();
  navigateTo('home');
});