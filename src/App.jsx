import React, { useState, useMemo } from 'react';
import { ScatterChart, Scatter, XAxis, YAxis, ZAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, Legend, ReferenceLine, ReferenceArea } from 'recharts';

// ──────────────────────────────────────────────────────────────────
// FASTRACK PORTFOLIO INTELLIGENCE
// A working PM decision tool — built as a job application artifact
// for Rahul · Senior PM · April 2026
// ──────────────────────────────────────────────────────────────────

const FASTRACK_SKUS = [
  // Analog — core
  { id: 'F1', name: 'Reflex Vox', cat: 'Smartwatch', price: 1599, rating: 4.1, reviews: 12400, momentum: 'High', launched: '2024' },
  { id: 'F2', name: 'Reflex Beat', cat: 'Smartwatch', price: 1299, rating: 4.0, reviews: 8900, momentum: 'High', launched: '2024' },
  { id: 'F3', name: 'Bare Basics Black', cat: 'Analog', price: 1095, rating: 4.4, reviews: 18200, momentum: 'Steady', launched: '2022' },
  { id: 'F4', name: 'Bare Basics Blue', cat: 'Analog', price: 1195, rating: 4.3, reviews: 11500, momentum: 'Steady', launched: '2023' },
  { id: 'F5', name: 'Tick Tock Brown', cat: 'Analog', price: 1995, rating: 4.2, reviews: 5400, momentum: 'Steady', launched: '2022' },
  { id: 'F6', name: 'Fastfit Multi', cat: 'Analog', price: 2495, rating: 4.3, reviews: 7800, momentum: 'High', launched: '2024' },
  { id: 'F7', name: 'Astor FR2 Pro', cat: 'Smartwatch', price: 3499, rating: 4.2, reviews: 4200, momentum: 'High', launched: '2025' },
  { id: 'F8', name: 'Dezire FX1 Pro', cat: 'Smartwatch', price: 2999, rating: 4.0, reviews: 3100, momentum: 'High', launched: '2025' },
  { id: 'F9', name: 'Casual White Dial', cat: 'Analog', price: 1495, rating: 4.4, reviews: 9200, momentum: 'Steady', launched: '2023' },
  { id: 'F10', name: 'Reflex Tees Kids', cat: 'Smartwatch', price: 999, rating: 3.8, reviews: 1800, momentum: 'Low', launched: '2023' },
  { id: 'F11', name: 'Sport Chrono Red', cat: 'Analog', price: 3995, rating: 4.0, reviews: 2100, momentum: 'Low', launched: '2022' },
  { id: 'F12', name: 'Loopholes Leather', cat: 'Analog', price: 2295, rating: 3.9, reviews: 1400, momentum: 'Declining', launched: '2021' },
  { id: 'F13', name: 'Hip Hop Black', cat: 'Analog', price: 1795, rating: 4.1, reviews: 3200, momentum: 'Steady', launched: '2023' },
  { id: 'F14', name: 'Stunners Sunglass-style', cat: 'Hybrid', price: 4995, rating: 4.2, reviews: 850, momentum: 'High', launched: '2025' },
  { id: 'F15', name: 'Trendies Pink Dial', cat: 'Analog', price: 1395, rating: 4.5, reviews: 6400, momentum: 'High', launched: '2024' },
  { id: 'F16', name: 'OG Digital Retro', cat: 'Digital', price: 1850, rating: 3.7, reviews: 980, momentum: 'Declining', launched: '2020' },
  { id: 'F17', name: 'Reflex Curv', cat: 'Smartwatch', price: 1799, rating: 4.1, reviews: 5600, momentum: 'High', launched: '2025' },
  { id: 'F18', name: 'Limitless FS2', cat: 'Smartwatch', price: 2299, rating: 4.0, reviews: 2800, momentum: 'Steady', launched: '2024' },
  { id: 'F19', name: 'Animal Print Ladies', cat: 'Analog', price: 1695, rating: 4.3, reviews: 2400, momentum: 'Steady', launched: '2023' },
  { id: 'F20', name: 'Slim Steel Date', cat: 'Analog', price: 2195, rating: 4.2, reviews: 4100, momentum: 'Steady', launched: '2022' },
];

const COMPETITOR_SKUS = [
  { brand: 'boAt', name: 'Wave Spectra', price: 1299, rating: 4.0 },
  { brand: 'boAt', name: 'Valour 1R', price: 4499, rating: 4.3 },
  { brand: 'boAt', name: 'Wave Elite', price: 999, rating: 3.9 },
  { brand: 'boAt', name: 'Lunar Prime', price: 1799, rating: 4.1 },
  { brand: 'Noise', name: 'ColorFit Pro 6', price: 2499, rating: 4.2 },
  { brand: 'Noise', name: 'ColorFit Ultra 3', price: 4999, rating: 4.3 },
  { brand: 'Noise', name: 'Endeavour 2', price: 5999, rating: 4.0 },
  { brand: 'Casio', name: 'Vintage A158', price: 2495, rating: 4.6 },
  { brand: 'Casio', name: 'G-Shock GA-2100', price: 8995, rating: 4.7 },
  { brand: 'Casio', name: 'F-91W Classic', price: 1295, rating: 4.6 },
  { brand: 'Titan', name: 'Edge Slim', price: 8995, rating: 4.4 },
  { brand: 'Titan', name: 'Karishma Day-Date', price: 3495, rating: 4.5 },
  { brand: 'Sonata', name: 'Smart 2', price: 1495, rating: 3.9 },
  { brand: 'Daniel Wellington', name: 'Petite Melrose', price: 12900, rating: 4.5 },
  { brand: 'Fossil', name: 'Gen 6 Hybrid', price: 9995, rating: 4.2 },
  { brand: 'Fire-Boltt', name: 'Brillia AMOLED', price: 1899, rating: 3.8 },
];

const BRAND_COLORS = {
  Fastrack: '#E63946',
  boAt: '#F77F00',
  Noise: '#7209B7',
  Casio: '#06A77D',
  Titan: '#1D3557',
  Sonata: '#8D99AE',
  'Daniel Wellington': '#D4A574',
  Fossil: '#3A0CA3',
  'Fire-Boltt': '#9D0208',
};

const CAT_COLORS = {
  Analog: '#0B0B0F',
  Smartwatch: '#E63946',
  Digital: '#F4A261',
  Hybrid: '#2A9D8F',
};

// ──────────────────────────────────────────────────────────────────
// SHARED BITS
// ──────────────────────────────────────────────────────────────────

const Pill = ({ children, color = '#0B0B0F', bg = '#FFE74C' }) => (
  <span style={{
    display: 'inline-block', padding: '3px 10px', fontSize: 10,
    fontFamily: 'JetBrains Mono, monospace', fontWeight: 600,
    letterSpacing: '0.08em', textTransform: 'uppercase',
    background: bg, color, borderRadius: 2,
  }}>{children}</span>
);

const SectionLabel = ({ children, num }) => (
  <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginBottom: 16 }}>
    <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, color: '#E63946', fontWeight: 700, letterSpacing: '0.15em' }}>
      § {num}
    </span>
    <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, color: '#6B6B73', fontWeight: 500, letterSpacing: '0.2em', textTransform: 'uppercase' }}>
      {children}
    </span>
    <div style={{ flex: 1, height: 1, background: '#E5E5E8' }} />
  </div>
);

// ──────────────────────────────────────────────────────────────────
// TAB 1 · PORTFOLIO HEALTH
// ──────────────────────────────────────────────────────────────────

function PortfolioHealth() {
  const [selected, setSelected] = useState(null);
  const [filter, setFilter] = useState('All');

  const filtered = filter === 'All' ? FASTRACK_SKUS : FASTRACK_SKUS.filter(s => s.cat === filter);

  // Quadrant logic: median price ₹1,795 · median rating 4.1
  const PRICE_MID = 1850;
  const RATING_MID = 4.15;

  const quadrants = useMemo(() => {
    const stars = filtered.filter(s => s.price >= PRICE_MID && s.rating >= RATING_MID);
    const cashCows = filtered.filter(s => s.price < PRICE_MID && s.rating >= RATING_MID);
    const questions = filtered.filter(s => s.price >= PRICE_MID && s.rating < RATING_MID);
    const dogs = filtered.filter(s => s.price < PRICE_MID && s.rating < RATING_MID);
    return { stars, cashCows, questions, dogs };
  }, [filtered]);

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 32 }}>
      <div>
        <SectionLabel num="01">The 2x2 — price vs. consumer love</SectionLabel>

        <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
          {['All', 'Analog', 'Smartwatch', 'Digital', 'Hybrid'].map(f => (
            <button key={f} onClick={() => setFilter(f)} style={{
              padding: '6px 14px', fontSize: 11, fontFamily: 'JetBrains Mono, monospace',
              fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase',
              background: filter === f ? '#0B0B0F' : 'transparent',
              color: filter === f ? '#FFE74C' : '#0B0B0F',
              border: '1.5px solid #0B0B0F', cursor: 'pointer', borderRadius: 0,
            }}>{f}</button>
          ))}
        </div>

        <div style={{ background: '#FAFAF7', border: '1.5px solid #0B0B0F', padding: 24, position: 'relative' }}>
          <ResponsiveContainer width="100%" height={460}>
            <ScatterChart margin={{ top: 20, right: 30, bottom: 50, left: 50 }}>
              <CartesianGrid strokeDasharray="2 4" stroke="#D4D4D8" />
              <ReferenceArea x1={PRICE_MID} y1={RATING_MID} x2={5000} y2={5} fill="#FFE74C" fillOpacity={0.18} />
              <ReferenceArea x1={0} y1={RATING_MID} x2={PRICE_MID} y2={5} fill="#2A9D8F" fillOpacity={0.10} />
              <ReferenceArea x1={PRICE_MID} y1={3.5} x2={5000} y2={RATING_MID} fill="#F4A261" fillOpacity={0.10} />
              <ReferenceArea x1={0} y1={3.5} x2={PRICE_MID} y2={RATING_MID} fill="#E63946" fillOpacity={0.08} />
              <ReferenceLine x={PRICE_MID} stroke="#0B0B0F" strokeDasharray="3 3" />
              <ReferenceLine y={RATING_MID} stroke="#0B0B0F" strokeDasharray="3 3" />
              <XAxis type="number" dataKey="price" name="Price" unit="₹" domain={[800, 5200]}
                tick={{ fontSize: 11, fontFamily: 'JetBrains Mono', fill: '#0B0B0F' }}
                label={{ value: 'PRICE (₹)', position: 'bottom', offset: 25, fontSize: 11, fontFamily: 'JetBrains Mono', letterSpacing: '0.15em' }} />
              <YAxis type="number" dataKey="rating" name="Rating" domain={[3.5, 5]}
                tick={{ fontSize: 11, fontFamily: 'JetBrains Mono', fill: '#0B0B0F' }}
                label={{ value: 'CONSUMER RATING', angle: -90, position: 'insideLeft', offset: -30, fontSize: 11, fontFamily: 'JetBrains Mono', letterSpacing: '0.15em' }} />
              <ZAxis type="number" dataKey="reviews" range={[60, 600]} name="Reviews" />
              <Tooltip
                cursor={{ strokeDasharray: '3 3' }}
                content={({ active, payload }) => {
                  if (!active || !payload?.length) return null;
                  const p = payload[0].payload;
                  return (
                    <div style={{ background: '#0B0B0F', color: '#FFE74C', padding: '10px 14px', fontFamily: 'JetBrains Mono', fontSize: 11, border: 'none' }}>
                      <div style={{ fontWeight: 700, marginBottom: 4 }}>{p.name}</div>
                      <div>₹{p.price.toLocaleString()} · ★ {p.rating}</div>
                      <div style={{ color: '#FAFAF7', opacity: 0.7 }}>{p.reviews.toLocaleString()} reviews · {p.momentum}</div>
                    </div>
                  );
                }}
              />
              <Scatter data={filtered} onClick={(d) => setSelected(d)}>
                {filtered.map((entry) => (
                  <Cell key={entry.id} fill={CAT_COLORS[entry.cat]} stroke="#0B0B0F" strokeWidth={1} cursor="pointer" />
                ))}
              </Scatter>
            </ScatterChart>
          </ResponsiveContainer>

          <div style={{ position: 'absolute', top: 36, left: 70, fontFamily: 'JetBrains Mono', fontSize: 9, color: '#0B0B0F', opacity: 0.5, letterSpacing: '0.2em' }}>HIDDEN GEMS</div>
          <div style={{ position: 'absolute', top: 36, right: 50, fontFamily: 'JetBrains Mono', fontSize: 9, color: '#0B0B0F', opacity: 0.5, letterSpacing: '0.2em' }}>★ STARS</div>
          <div style={{ position: 'absolute', bottom: 80, left: 70, fontFamily: 'JetBrains Mono', fontSize: 9, color: '#0B0B0F', opacity: 0.5, letterSpacing: '0.2em' }}>DOGS</div>
          <div style={{ position: 'absolute', bottom: 80, right: 50, fontFamily: 'JetBrains Mono', fontSize: 9, color: '#0B0B0F', opacity: 0.5, letterSpacing: '0.2em' }}>QUESTION MARKS</div>
        </div>

        <div style={{ display: 'flex', gap: 16, marginTop: 12, flexWrap: 'wrap', fontFamily: 'JetBrains Mono', fontSize: 10, color: '#6B6B73' }}>
          {Object.entries(CAT_COLORS).map(([k, v]) => (
            <div key={k} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <div style={{ width: 10, height: 10, background: v, border: '1px solid #0B0B0F' }} /> {k}
            </div>
          ))}
          <div style={{ marginLeft: 'auto', opacity: 0.6 }}>bubble size = review volume</div>
        </div>
      </div>

      <div>
        <SectionLabel num="02">PM Read</SectionLabel>

        <div style={{ background: '#0B0B0F', color: '#FAFAF7', padding: 20, marginBottom: 16 }}>
          <Pill bg="#E63946" color="#FAFAF7">Action</Pill>
          <div style={{ fontFamily: 'Fraunces, Georgia, serif', fontSize: 22, lineHeight: 1.2, marginTop: 12, fontWeight: 500 }}>
            Reflex line is carrying the portfolio. Bare Basics is a stealth cash cow.
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 20 }}>
          <Stat label="Stars" value={quadrants.stars.length} bg="#FFE74C" />
          <Stat label="Cash Cows" value={quadrants.cashCows.length} bg="#2A9D8F" color="#FAFAF7" />
          <Stat label="Question Marks" value={quadrants.questions.length} bg="#F4A261" />
          <Stat label="Dogs" value={quadrants.dogs.length} bg="#E63946" color="#FAFAF7" />
        </div>

        <SectionLabel num="03">Recommendations</SectionLabel>

        <Reco
          tag="DOUBLE DOWN"
          color="#2A9D8F"
          title="Bare Basics ladder"
          body="₹1,095 SKU has 18.2K reviews at 4.4★. This is the franchise. Build a premium tier (₹1,795–2,495) to capture the upgrader before they leave for boAt or Casio."
        />
        <Reco
          tag="KILL"
          color="#E63946"
          title="OG Digital Retro · Loopholes Leather"
          body="Both below 4.0★, declining momentum, sub-1.5K reviews. Free up shelf space. Roll learnings into a single 'retro' capsule with stronger visual ID."
        />
        <Reco
          tag="FIX"
          color="#F4A261"
          title="Sport Chrono ₹3,995"
          body="Premium price, dog rating. Either reposition pricing to ₹2,995 to compete with Reflex Vox, or rebuild as a true performance line with HRM strap."
        />
        <Reco
          tag="LAUNCH"
          color="#FFE74C"
          title="Hybrid analog @ ₹3,499"
          body="Stunners is showing early traction (4.2★, low volume). The hybrid quadrant is empty for the youth segment. See Tab 2 for the gap thesis."
        />
      </div>
    </div>
  );
}

const Stat = ({ label, value, bg, color = '#0B0B0F' }) => (
  <div style={{ background: bg, color, padding: '14px 16px', border: '1.5px solid #0B0B0F' }}>
    <div style={{ fontFamily: 'JetBrains Mono', fontSize: 9, letterSpacing: '0.15em', textTransform: 'uppercase', opacity: 0.85 }}>{label}</div>
    <div style={{ fontFamily: 'Fraunces, Georgia, serif', fontSize: 32, fontWeight: 600, lineHeight: 1, marginTop: 4 }}>{value}</div>
  </div>
);

const Reco = ({ tag, color, title, body }) => (
  <div style={{ paddingBottom: 16, marginBottom: 16, borderBottom: '1px dashed #D4D4D8' }}>
    <Pill bg={color} color="#FAFAF7">{tag}</Pill>
    <div style={{ fontFamily: 'Fraunces, Georgia, serif', fontSize: 16, fontWeight: 600, marginTop: 8, marginBottom: 4, color: '#0B0B0F' }}>{title}</div>
    <div style={{ fontSize: 13, lineHeight: 1.5, color: '#3A3A40' }}>{body}</div>
  </div>
);

// ──────────────────────────────────────────────────────────────────
// TAB 2 · COMPETITIVE GAP MAP
// ──────────────────────────────────────────────────────────────────

function GapMap() {
  const [hidden, setHidden] = useState(new Set());

  const toggleBrand = (b) => {
    const next = new Set(hidden);
    next.has(b) ? next.delete(b) : next.add(b);
    setHidden(next);
  };

  const allBrands = ['Fastrack', 'boAt', 'Noise', 'Casio', 'Titan', 'Sonata', 'Daniel Wellington', 'Fossil', 'Fire-Boltt'];

  const fastrackData = FASTRACK_SKUS
    .filter(() => !hidden.has('Fastrack'))
    .map(s => ({ ...s, brand: 'Fastrack' }));

  const compData = COMPETITOR_SKUS.filter(s => !hidden.has(s.brand));

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 32 }}>
      <div>
        <SectionLabel num="01">Where Fastrack sits vs. the field</SectionLabel>

        <div style={{ display: 'flex', gap: 6, marginBottom: 16, flexWrap: 'wrap' }}>
          {allBrands.map(b => (
            <button key={b} onClick={() => toggleBrand(b)} style={{
              padding: '5px 11px', fontSize: 10, fontFamily: 'JetBrains Mono, monospace',
              fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase',
              background: hidden.has(b) ? 'transparent' : BRAND_COLORS[b],
              color: hidden.has(b) ? '#6B6B73' : '#FAFAF7',
              border: `1.5px solid ${hidden.has(b) ? '#D4D4D8' : BRAND_COLORS[b]}`,
              cursor: 'pointer', borderRadius: 0,
              opacity: hidden.has(b) ? 0.5 : 1,
            }}>{b}</button>
          ))}
        </div>

        <div style={{ background: '#FAFAF7', border: '1.5px solid #0B0B0F', padding: 24, position: 'relative' }}>
          <ResponsiveContainer width="100%" height={480}>
            <ScatterChart margin={{ top: 20, right: 30, bottom: 50, left: 50 }}>
              <CartesianGrid strokeDasharray="2 4" stroke="#D4D4D8" />

              {/* WHITE SPACE callout: ₹3,000–5,000 hybrid sweet spot */}
              <ReferenceArea x1={3000} y1={4.3} x2={5500} y2={4.7} fill="#FFE74C" fillOpacity={0.4} stroke="#0B0B0F" strokeDasharray="4 2" />

              <XAxis type="number" dataKey="price" name="Price" unit="₹" domain={[800, 13500]}
                tick={{ fontSize: 11, fontFamily: 'JetBrains Mono', fill: '#0B0B0F' }}
                label={{ value: 'PRICE (₹)', position: 'bottom', offset: 25, fontSize: 11, fontFamily: 'JetBrains Mono', letterSpacing: '0.15em' }} />
              <YAxis type="number" dataKey="rating" name="Rating" domain={[3.5, 5]}
                tick={{ fontSize: 11, fontFamily: 'JetBrains Mono', fill: '#0B0B0F' }}
                label={{ value: 'CONSUMER RATING', angle: -90, position: 'insideLeft', offset: -30, fontSize: 11, fontFamily: 'JetBrains Mono', letterSpacing: '0.15em' }} />
              <Tooltip
                cursor={{ strokeDasharray: '3 3' }}
                content={({ active, payload }) => {
                  if (!active || !payload?.length) return null;
                  const p = payload[0].payload;
                  return (
                    <div style={{ background: '#0B0B0F', color: '#FFE74C', padding: '10px 14px', fontFamily: 'JetBrains Mono', fontSize: 11 }}>
                      <div style={{ fontWeight: 700, marginBottom: 4 }}>{p.brand} · {p.name}</div>
                      <div>₹{p.price.toLocaleString()} · ★ {p.rating}</div>
                    </div>
                  );
                }}
              />
              <Scatter name="Fastrack" data={fastrackData}>
                {fastrackData.map((e, i) => <Cell key={i} fill={BRAND_COLORS.Fastrack} stroke="#0B0B0F" strokeWidth={1.5} />)}
              </Scatter>
              <Scatter name="Competitors" data={compData}>
                {compData.map((e, i) => <Cell key={i} fill={BRAND_COLORS[e.brand]} stroke="#0B0B0F" strokeWidth={0.8} fillOpacity={0.7} />)}
              </Scatter>
            </ScatterChart>
          </ResponsiveContainer>

          <div style={{
            position: 'absolute', top: 70, left: '38%',
            background: '#0B0B0F', color: '#FFE74C', padding: '6px 10px',
            fontFamily: 'JetBrains Mono', fontSize: 10, letterSpacing: '0.1em',
            transform: 'rotate(-2deg)',
          }}>
            ◆ WHITE SPACE
          </div>
        </div>
      </div>

      <div>
        <SectionLabel num="02">The Thesis</SectionLabel>

        <div style={{ background: '#FFE74C', padding: 20, marginBottom: 16, border: '1.5px solid #0B0B0F' }}>
          <Pill bg="#0B0B0F" color="#FFE74C">Gap</Pill>
          <div style={{ fontFamily: 'Fraunces, Georgia, serif', fontSize: 22, lineHeight: 1.2, marginTop: 12, fontWeight: 500 }}>
            ₹3,000–5,500 · 4.3+ rating · hybrid analog with smart features.
          </div>
          <div style={{ fontSize: 13, lineHeight: 1.5, marginTop: 12, color: '#3A3A40' }}>
            boAt and Noise own the pure smartwatch lane. Casio and Titan Edge own the premium analog lane. Nobody under ₹6K owns the <em>analog-first watch with smart guts</em> — which is exactly what a 22-year-old who finds smartwatches "too gym bro" wants.
          </div>
        </div>

        <SectionLabel num="03">What this looks like</SectionLabel>

        <Spec label="Codename" value="Project Reflex Hybrid" />
        <Spec label="Target SRP" value="₹3,499" />
        <Spec label="Target margin" value="38–42%" />
        <Spec label="Hero feature" value="Mechanical analog face · hidden OLED notifications strip · 14-day battery" />
        <Spec label="Audience" value="Tier-1 college, 19–24, anti-fitness-watch crowd" />
        <Spec label="Channel mix" value="50% Myntra/Nykaa Fashion · 30% Amazon · 20% Titan retail" />
        <Spec label="Why now" value="Casio retro revival has made analog cool again for Gen Z. Window: 18 months." />

        <div style={{ marginTop: 20, padding: 16, background: '#0B0B0F', color: '#FAFAF7' }}>
          <div style={{ fontFamily: 'JetBrains Mono', fontSize: 10, letterSpacing: '0.15em', color: '#FFE74C', marginBottom: 8 }}>RISK</div>
          <div style={{ fontSize: 13, lineHeight: 1.5 }}>
            Cannibalizes Reflex line if positioned wrong. Hybrid as a category has burned Fossil. Mitigate with sharp visual ID — this is a watch first, smart second.
          </div>
        </div>
      </div>
    </div>
  );
}

const Spec = ({ label, value }) => (
  <div style={{ display: 'grid', gridTemplateColumns: '110px 1fr', gap: 12, padding: '10px 0', borderBottom: '1px dashed #D4D4D8' }}>
    <div style={{ fontFamily: 'JetBrains Mono', fontSize: 10, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#6B6B73', paddingTop: 2 }}>{label}</div>
    <div style={{ fontSize: 13, lineHeight: 1.4, color: '#0B0B0F' }}>{value}</div>
  </div>
);

// ──────────────────────────────────────────────────────────────────
// TAB 3 · LAUNCH SIMULATOR
// ──────────────────────────────────────────────────────────────────

function LaunchSim() {
  const [category, setCategory] = useState('Hybrid');
  const [price, setPrice] = useState(3499);
  const [marketing, setMarketing] = useState(2.5);
  const [segment, setSegment] = useState('Tier-1 College');

  const calc = useMemo(() => {
    // Toy model — defensible, not exact. Anchored on Indian wearable TAM ~22M units/yr.
    const segmentMultiplier = { 'Tier-1 College': 1.0, 'Tier-2 Working': 1.4, 'Premium Urban': 0.6, 'Female 18-25': 0.9 }[segment];
    const catMultiplier = { Analog: 0.8, Smartwatch: 1.3, Hybrid: 0.7, Digital: 0.5 }[category];

    // Price elasticity — sweet spot ₹1,500–3,500 for Fastrack
    const priceFit = price < 1500 ? 0.6 : price < 3500 ? 1.0 : price < 5000 ? 0.7 : 0.4;

    const tam = Math.round(22_000_000 * 0.08 * segmentMultiplier * catMultiplier);
    const reachableShare = Math.min(0.04, 0.008 + marketing * 0.008) * priceFit;
    const yr1Units = Math.round(tam * reachableShare);
    const revenue = yr1Units * price;
    const gm = revenue * 0.40;
    const marketingSpend = marketing * 10_000_000; // ₹ Cr
    const contrib = gm - marketingSpend;
    const payback = marketingSpend / (gm / 12);

    // Cannibalization heuristic
    const cannibalizationSku = FASTRACK_SKUS.find(s =>
      s.cat === category && Math.abs(s.price - price) < 600
    );
    const cannibalizationRisk = cannibalizationSku ? 'HIGH' : (
      FASTRACK_SKUS.find(s => Math.abs(s.price - price) < 400) ? 'MED' : 'LOW'
    );

    return {
      tam, yr1Units, revenue, gm, marketingSpend, contrib, payback,
      cannibalizationRisk, cannibalizationSku,
      verdict: contrib > 30_000_000 ? 'GREEN' : contrib > 0 ? 'AMBER' : 'RED',
    };
  }, [category, price, marketing, segment]);

  const verdictMap = {
    GREEN: { bg: '#2A9D8F', label: 'SHIP IT', body: 'Strong contribution margin and clear segment fit. Move to PRD.' },
    AMBER: { bg: '#F4A261', label: 'TENSION', body: 'Marginal. Either trim marketing spend, or push price 8–12% higher and re-test.' },
    RED: { bg: '#E63946', label: 'KILL', body: 'Negative contribution after marketing. Wrong cat × price × segment combination.' },
  };
  const v = verdictMap[calc.verdict];

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '380px 1fr', gap: 32 }}>
      <div>
        <SectionLabel num="01">Inputs</SectionLabel>

        <Field label="Category">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
            {['Analog', 'Smartwatch', 'Hybrid', 'Digital'].map(c => (
              <button key={c} onClick={() => setCategory(c)} style={{
                padding: '10px', fontSize: 11, fontFamily: 'JetBrains Mono',
                fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase',
                background: category === c ? CAT_COLORS[c] : 'transparent',
                color: category === c ? (c === 'Analog' ? '#FFE74C' : '#FAFAF7') : '#0B0B0F',
                border: `1.5px solid ${CAT_COLORS[c]}`, cursor: 'pointer',
              }}>{c}</button>
            ))}
          </div>
        </Field>

        <Field label={`Target SRP · ₹${price.toLocaleString()}`}>
          <input type="range" min={799} max={5999} step={100} value={price}
            onChange={e => setPrice(+e.target.value)}
            style={{ width: '100%', accentColor: '#E63946' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'JetBrains Mono', fontSize: 9, color: '#6B6B73', marginTop: 4 }}>
            <span>₹799</span><span>₹2,499</span><span>₹5,999</span>
          </div>
        </Field>

        <Field label={`Marketing spend · ₹${marketing.toFixed(1)} Cr`}>
          <input type="range" min={0.5} max={8} step={0.1} value={marketing}
            onChange={e => setMarketing(+e.target.value)}
            style={{ width: '100%', accentColor: '#E63946' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'JetBrains Mono', fontSize: 9, color: '#6B6B73', marginTop: 4 }}>
            <span>₹0.5 Cr</span><span>₹4 Cr</span><span>₹8 Cr</span>
          </div>
        </Field>

        <Field label="Segment">
          <select value={segment} onChange={e => setSegment(e.target.value)} style={{
            width: '100%', padding: '10px', fontSize: 12, fontFamily: 'JetBrains Mono',
            border: '1.5px solid #0B0B0F', background: '#FAFAF7', borderRadius: 0,
          }}>
            <option>Tier-1 College</option>
            <option>Tier-2 Working</option>
            <option>Premium Urban</option>
            <option>Female 18-25</option>
          </select>
        </Field>

        <div style={{ marginTop: 24, padding: 14, background: '#FAFAF7', border: '1px dashed #6B6B73' }}>
          <div style={{ fontFamily: 'JetBrains Mono', fontSize: 9, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#6B6B73', marginBottom: 8 }}>Model assumptions</div>
          <div style={{ fontSize: 11, lineHeight: 1.5, color: '#3A3A40' }}>
            Indian wearable + watch TAM ~22M units/yr (IDC '25). Fastrack addressable ~8%. Gross margin 40% (Titan FY24 disclosed). Marketing recovers in months when contribution &gt; 0.
          </div>
        </div>
      </div>

      <div>
        <SectionLabel num="02">Outputs</SectionLabel>

        <div style={{ background: v.bg, color: '#FAFAF7', padding: 20, marginBottom: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <Pill bg="#0B0B0F" color="#FAFAF7">Verdict</Pill>
            <span style={{ fontFamily: 'JetBrains Mono', fontSize: 11, letterSpacing: '0.15em' }}>{calc.verdict}</span>
          </div>
          <div style={{ fontFamily: 'Fraunces, Georgia, serif', fontSize: 32, lineHeight: 1.1, marginTop: 12, fontWeight: 600 }}>
            {v.label}
          </div>
          <div style={{ fontSize: 13, lineHeight: 1.5, marginTop: 8, opacity: 0.95 }}>{v.body}</div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 16 }}>
          <BigStat label="Year 1 units" value={calc.yr1Units.toLocaleString()} />
          <BigStat label="Revenue" value={`₹${(calc.revenue / 10_000_000).toFixed(1)} Cr`} />
          <BigStat label="Gross margin" value={`₹${(calc.gm / 10_000_000).toFixed(1)} Cr`} />
          <BigStat label="Contribution" value={`₹${(calc.contrib / 10_000_000).toFixed(1)} Cr`} highlight={calc.contrib > 0} />
          <BigStat label="Payback" value={calc.payback < 24 ? `${calc.payback.toFixed(1)} mo` : '> 24 mo'} />
          <BigStat label="Cannibalization" value={calc.cannibalizationRisk} risk={calc.cannibalizationRisk} />
        </div>

        {calc.cannibalizationSku && (
          <div style={{ padding: 14, background: '#FFE74C', border: '1.5px solid #0B0B0F', marginBottom: 16 }}>
            <div style={{ fontFamily: 'JetBrains Mono', fontSize: 10, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 4 }}>⚠ Conflict detected</div>
            <div style={{ fontSize: 13, color: '#0B0B0F' }}>
              <strong>{calc.cannibalizationSku.name}</strong> sits at ₹{calc.cannibalizationSku.price} in the same category. Expect 15–30% volume cannibalization unless visually differentiated.
            </div>
          </div>
        )}

        <div style={{ padding: 16, background: '#0B0B0F', color: '#FAFAF7' }}>
          <div style={{ fontFamily: 'JetBrains Mono', fontSize: 10, letterSpacing: '0.15em', color: '#FFE74C', marginBottom: 8 }}>RECOMMENDED GTM</div>
          <div style={{ fontSize: 13, lineHeight: 1.6 }}>
            {price < 2000 && '→ Marketplace-first (Amazon, Flipkart). Influencer-led. Bundle with student offers.'}
            {price >= 2000 && price < 4000 && '→ Myntra + Nykaa Fashion lead. Soft launch on fastrack.in 4 weeks early. Campus activations in 6 metros.'}
            {price >= 4000 && '→ Titan retail flagship + premium e-com (Tata CLiQ Luxury, Nykaa Fashion). Brand campaign needed; performance alone won\'t justify.'}
          </div>
        </div>
      </div>
    </div>
  );
}

const Field = ({ label, children }) => (
  <div style={{ marginBottom: 18 }}>
    <div style={{ fontFamily: 'JetBrains Mono', fontSize: 10, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#0B0B0F', marginBottom: 8, fontWeight: 600 }}>{label}</div>
    {children}
  </div>
);

const BigStat = ({ label, value, highlight, risk }) => {
  let bg = '#FAFAF7', color = '#0B0B0F', border = '#0B0B0F';
  if (highlight) { bg = '#2A9D8F'; color = '#FAFAF7'; border = '#2A9D8F'; }
  if (risk === 'HIGH') { bg = '#E63946'; color = '#FAFAF7'; border = '#E63946'; }
  if (risk === 'MED') { bg = '#F4A261'; color = '#0B0B0F'; border = '#F4A261'; }
  if (risk === 'LOW') { bg = '#2A9D8F'; color = '#FAFAF7'; border = '#2A9D8F'; }
  return (
    <div style={{ background: bg, color, padding: '14px 16px', border: `1.5px solid ${border}` }}>
      <div style={{ fontFamily: 'JetBrains Mono', fontSize: 9, letterSpacing: '0.12em', textTransform: 'uppercase', opacity: 0.8 }}>{label}</div>
      <div style={{ fontFamily: 'Fraunces, Georgia, serif', fontSize: 24, fontWeight: 600, lineHeight: 1.1, marginTop: 4 }}>{value}</div>
    </div>
  );
};

// ──────────────────────────────────────────────────────────────────
// SHELL
// ──────────────────────────────────────────────────────────────────

export default function App() {
  const [tab, setTab] = useState('health');

  const tabs = [
    { id: 'health', label: 'Portfolio Health', sub: 'where we stand today' },
    { id: 'gap', label: 'Competitive Gap Map', sub: 'where the market isn\'t' },
    { id: 'sim', label: 'Launch Simulator', sub: 'should we ship it' },
  ];

  return (
    <div style={{
      minHeight: '100vh', background: '#FAFAF7', color: '#0B0B0F',
      fontFamily: '-apple-system, BlinkMacSystemFont, sans-serif',
      padding: '32px 40px',
    }}>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600;9..144,700&family=JetBrains+Mono:wght@400;500;600;700&display=swap" rel="stylesheet" />

      <style>{`
        body { background: #FAFAF7; margin: 0; }
        * { box-sizing: border-box; }
        button:hover { opacity: 0.85; }
      `}</style>

      {/* Masthead */}
      <header style={{ borderBottom: '2px solid #0B0B0F', paddingBottom: 16, marginBottom: 32 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <div>
            <div style={{ fontFamily: 'JetBrains Mono', fontSize: 10, letterSpacing: '0.25em', color: '#E63946', fontWeight: 700 }}>
              FASTRACK · INTERNAL · MARKETING PM TOOL · V0.1
            </div>
            <h1 style={{
              fontFamily: 'Fraunces, Georgia, serif', fontSize: 56, fontWeight: 600,
              margin: '8px 0 0', letterSpacing: '-0.02em', lineHeight: 1,
            }}>
              Portfolio Intelligence
            </h1>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontFamily: 'JetBrains Mono', fontSize: 10, letterSpacing: '0.15em', color: '#6B6B73' }}>
              BUILT BY RAHUL · APR 2026
            </div>
            <div style={{ fontFamily: 'JetBrains Mono', fontSize: 10, letterSpacing: '0.15em', color: '#6B6B73', marginTop: 4 }}>
              Q2 PORTFOLIO REVIEW
            </div>
          </div>
        </div>
        <div style={{ fontFamily: 'Fraunces, Georgia, serif', fontStyle: 'italic', fontSize: 17, color: '#3A3A40', marginTop: 12, maxWidth: 700, lineHeight: 1.4 }}>
          A working tool, not a deck. Three views a Fastrack PM would actually use to decide what to launch, kill, and double down on.
        </div>
      </header>

      {/* Tabs */}
      <nav style={{ display: 'flex', gap: 0, marginBottom: 32, borderBottom: '1px solid #D4D4D8' }}>
        {tabs.map((t, i) => (
          <button key={t.id} onClick={() => setTab(t.id)} style={{
            flex: 1, padding: '18px 20px', textAlign: 'left',
            background: tab === t.id ? '#0B0B0F' : 'transparent',
            color: tab === t.id ? '#FAFAF7' : '#0B0B0F',
            border: 'none', borderRight: i < tabs.length - 1 ? '1px solid #D4D4D8' : 'none',
            cursor: 'pointer', borderRadius: 0,
          }}>
            <div style={{ fontFamily: 'JetBrains Mono', fontSize: 9, letterSpacing: '0.15em', opacity: 0.7 }}>
              0{i + 1} / 03
            </div>
            <div style={{ fontFamily: 'Fraunces, Georgia, serif', fontSize: 22, fontWeight: 600, marginTop: 4 }}>
              {t.label}
            </div>
            <div style={{ fontFamily: 'Fraunces, Georgia, serif', fontStyle: 'italic', fontSize: 13, opacity: 0.7, marginTop: 2 }}>
              {t.sub}
            </div>
          </button>
        ))}
      </nav>

      {/* Body */}
      <main>
        {tab === 'health' && <PortfolioHealth />}
        {tab === 'gap' && <GapMap />}
        {tab === 'sim' && <LaunchSim />}
      </main>

      {/* Footer */}
      <footer style={{ marginTop: 64, paddingTop: 24, borderTop: '1px solid #D4D4D8', display: 'flex', justifyContent: 'space-between', fontFamily: 'JetBrains Mono', fontSize: 10, color: '#6B6B73', letterSpacing: '0.1em' }}>
        <div>SOURCES — fastrack.in · amazon.in bestseller data (Mar 2026) · IDC India · public reviews. SKU set illustrative.</div>
        <div>NOT AFFILIATED WITH TITAN CO. · APPLICATION ARTIFACT</div>
      </footer>
    </div>
  );
}
