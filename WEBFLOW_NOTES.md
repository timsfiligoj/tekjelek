# Webflow Implementation Notes – ŠD Tek je lek

## Section → Webflow Component Mapping

| HTML Section | Webflow Component | Notes |
|---|---|---|
| `nav` + `.nav-mobile` | **Navbar** (built-in) | Use Webflow's native Navbar component with dropdown for mobile. Logo is text-based (`ŠD TEK je LEK`), not an image. |
| `#home` (Hero) | **Hero Section** | Full-viewport gradient background. Use Background Image/Gradient in Style panel. Team photo is a regular image asset. |
| `#o-nas` (O nas) | **Section** | Simple centered text block. No CMS needed — static "about" content. |
| `#programi` (Programi) | **Section + Grid (3-col)** | Three cards. Could be static or CMS-powered if programs change frequently. |
| `#trenerji` (Trenerji) | **Section + Grid (4-col)** | Four trainer cards with avatar initials. Consider CMS Collection for easy updates. |
| `#dosezki` (Dosežki) | **Section + Grid (2-col)** | Dark background section. Left: featured athlete box. Right: mini achievement grid. |
| `#video` (Video) | **Section + Embed** | YouTube iframe. Use Webflow's Video/Embed component. |
| `#urnik` (Urnik) | **Section + Grid (auto-fit)** | Schedule cards. Static content unless schedule changes often. |
| `#rekordi` (Rekordi) | **Section + Tabs** | Use Webflow's native **Tabs** component for Člani/Članice toggle. Tables inside each tab pane. |
| `#lokacije` (Lokacije) | **Section + Grid (3-col)** | Location cards. Static content. |
| `#vkljuci-se` (Pridruži se) | **Section + Grid (2-col)** | Left: info + pricing. Right: contact form. Use Webflow's native Form component. |
| `#sponzorji` (Sponzorji) | **Section** | Partner logos/names in a flex row. |
| `footer` | **Footer** (built-in) | 4-column grid. Use Webflow's Symbol for reuse across pages. |

## Recommended CMS Collections

### 1. **Novice (Blog Posts)**
| Field | Type | Notes |
|---|---|---|
| `Naslov` | Plain Text | Article title |
| `Datum` | Date | Publication date |
| `Vsebina` | Rich Text | Article body |
| `Slika` | Image | Featured image |
| `Povzetek` | Plain Text | Short excerpt for card preview |
| `Kategorija` | Option | e.g., Tekmovanja, Vpis, Treningi |

**Use for:** `novice.html` article cards, future blog listing page.

### 2. **Rezultati tekem (Race Results)**
| Field | Type | Notes |
|---|---|---|
| `Tekač/ica` | Plain Text | Athlete name |
| `Disciplina` | Plain Text | e.g., Maraton, 10 km cesta, 100 m |
| `Rezultat` | Plain Text | Time or placement |
| `Tekma` | Plain Text | Event name |
| `Mesto` | Plain Text | City |
| `Datum` | Date | Event date |
| `Spol` | Option | Član / Članica (for tab filtering) |

**Use for:** `#dosezki` achievement boxes and `#rekordi` records tables. Filter by `Spol` for the Člani/Članice tabs.

### 3. **Rekordi društva (Club Records)**
| Field | Type | Notes |
|---|---|---|
| `Disciplina` | Plain Text | e.g., 3000 m KT, Maraton |
| `Rezultat` | Plain Text | Record time |
| `Tekač/ica` | Plain Text | Record holder |
| `Leto` | Number | Year achieved |
| `Mesto` | Plain Text | City |
| `Kategorija` | Option | Člani / Članice |

**Use for:** Records tables in `#rekordi` section. This allows the club to update records without editing the site.

### 4. **Trenerji (Trainers)** *(optional)*
| Field | Type | Notes |
|---|---|---|
| `Ime` | Plain Text | Full name |
| `Inicialke` | Plain Text | Initials for avatar (e.g., MP) |
| `Vloga` | Plain Text | Role + license |
| `Opis` | Plain Text | Short bio |
| `Vrstni red` | Number | Sort order |

**Use for:** Trainer cards in `#trenerji`. Only needed if trainers change frequently.

## Webflow-Specific Implementation Tips

### Fonts
- **Barlow Condensed** and **DM Sans** are both available in Google Fonts, which Webflow supports natively via Project Settings → Fonts.

### CSS Custom Properties
- Webflow doesn't support CSS variables natively in the Designer. Convert `var(--b600)` etc. to hex values directly:
  - `--b900: #061A40` | `--b800: #0E2E6B` | `--b700: #1348A1` | `--b600: #1A5EC8`
  - `--b500: #2176F3` | `--b400: #4D9EF8` | `--b300: #82C4FB` | `--b100: #D9EDFF`
  - `--g900: #0D1929` | `--g700: #374151` | `--g500: #6B7B8D`

### Animations
- The `.fu` (fade-up) animation classes use IntersectionObserver in JS. In Webflow, replace with **Scroll Animations** → "While scrolling into view" → Move + Opacity interaction.

### Contact Form
- Replace the custom JS form handler with Webflow's native Form component. Configure form action in Webflow's Form settings (email notifications are built-in).

### Records Tabs
- Use Webflow's **Tabs** component. If CMS-powered, use Webflow's CMS filter or conditional visibility to show Člani/Članice data.

### Responsive
- All breakpoints are already defined. Map to Webflow's breakpoints:
  - Desktop: default
  - Tablet: 960px (map to Webflow's Tablet at 991px)
  - Mobile Landscape: 600px (map to Webflow's Mobile Landscape at 767px)

### Symbols (Reusable Components)
Create Webflow Symbols for:
- **Navbar** (used on index + novice pages)
- **Footer** (used on all pages)
- **Program Card** (reused 3x in programs section)
- **Trainer Card** (reused 4x in trainers section)

### Page Structure
| Page | Webflow Page |
|---|---|
| `index.html` | Home (default) |
| `novice.html` | `/novice` — CMS Collection List page |
