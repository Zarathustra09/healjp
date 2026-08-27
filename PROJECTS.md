# PROJECTS.md

Source of truth for portfolio project content: descriptions, tags, and the screenshot map for everything under `public/assets/img/projects/`. This content was carried over from a sibling project, `heal` (an earlier iteration of this same portfolio), where it lived as component data and per-project view files.

## Image path rule — read before wiring this into the app

Screenshots live in **`public/assets/img/projects/<project>/<screen>.jpg`**. Because `healjp` keeps them under `public/`, Vite serves them as static files at the site root — reference them as a **plain absolute URL string**, e.g.:

```
/assets/img/projects/alberto/dashboard.jpg
```

**Do not** `import` them and **do not** use the `@/` alias. That's how the `heal` sibling project does it (`src/assets/img/...`, imported and bundled by Vite) — this repo's layout is different, so copying that pattern over will break.

## Suggested slugs

| Project | Slug |
| --- | --- |
| Alberto Mansion Museum | `alberto-mansion` |
| SaktoSpace — AR E-Commerce | `saktospace` |
| SentriSafe — AI Safety Routing | `sentrisafe` |
| Netsworks Inc. | `netsworks` |
| Rowescroft Cafe | `rowescroft` |
| Madesan Home Builders | `madesan` |

---

## 1. Alberto Mansion Museum

- **Live URL:** https://albertomansionbinan.com
- **Type:** Reservation System
- **Tags:** Laravel, Blade, MySQL, PHP, Bootstrap
- **Description:** Reservation and visitor management platform for a historical colonial landmark in Biñan City, Laguna. Includes visitor feedback, gallery showcasing, event booking, and real-time satisfaction ratings.

### Screenshots (8)

| Image path | Title | Badge | Description |
| --- | --- | --- | --- |
| `/assets/img/projects/alberto/dashboard.jpg` | Museum Dashboard | Analytics | Monitor overall statistics including age and gender demographics, visit-range filtering, and report generation. |
| `/assets/img/projects/alberto/reservation_management.jpg` | Reservation Management | Reservations | Manage reservation schedules and keep visitor bookings organized across museum operations. |
| `/assets/img/projects/alberto/event_management.jpg` | Event Management | Events | Create and manage upcoming or ongoing museum events so guests always see what is happening next. |
| `/assets/img/projects/alberto/artifact_management.jpg` | Artifact Management | Collections | Maintain the catalog of artifacts and historically significant items preserved by the museum. |
| `/assets/img/projects/alberto/gallery_management.jpg` | Gallery Management | CMS | Update the gallery assets and control the images shown to visitors in the public gallery sections. |
| `/assets/img/projects/alberto/guest_event.jpg` | Guest Events View | Guest Portal | Provide guests with a clear events page to browse upcoming and ongoing museum activities. |
| `/assets/img/projects/alberto/guest_gallery.jpg` | Guest Gallery View | Public Gallery | Display curated museum images in a guest-friendly gallery experience. |
| `/assets/img/projects/alberto/landing_page.jpg` | Landing Page Experience | Showcase | Present the mansion, historical stories, and featured artifacts in the initial visitor-facing website view. |

---

## 2. SaktoSpace — AR E-Commerce

- **Live URL:** https://saktospace.com
- **Type:** Augmented Reality
- **Tags:** Flutter, Dart, Laravel, ARKit/ARCore, Blade
- **Description:** Augmented reality e-commerce platform (FC Home Center) built with Flutter & Laravel. Lets customers visualize furniture and home products in their own space using AR technology before purchasing.

### Screenshots (6)

| Image path | Title | Badge | Description |
| --- | --- | --- | --- |
| `/assets/img/projects/saktospace/dashboard.jpg` | SaaS Analytics Dashboard | Dashboard | Monitor recent purchases, payments, and high-level performance metrics in one view. |
| `/assets/img/projects/saktospace/ar_product_management.jpg` | AR Product Management | Products | Manage product records and keep AR model mappings accurate for each item. |
| `/assets/img/projects/saktospace/category_management.jpg` | Category Management | Catalog | Organize furniture, appliances, and other catalog groups with a clear taxonomy. |
| `/assets/img/projects/saktospace/order_management.jpg` | Order Management | Orders | Track deliveries, returns, and cancellations with actionable status controls. |
| `/assets/img/projects/saktospace/payment_history.jpg` | Payment History | Payments | Review refunded, successful, and canceled transactions with complete payment context. |
| `/assets/img/projects/saktospace/promotion_management.jpg` | Promotion Management | Promotions | Upload and manage product promotions to boost campaign visibility and conversion. |

---

## 3. SentriSafe — AI Safety Routing

- **Live URL:** https://sentrisafe.net
- **Type:** AI + Google Maps
- **Tags:** Flutter, Laravel, Google Maps API, AI/ML, i18n
- **Description:** AI-driven safety navigation platform integrating Google Maps to provide intelligent, safety-aware route recommendations. Multi-language support (English, Thai, Myanmar, Arabic) for diverse international users.

### Screenshots (6)

| Image path | Title | Badge | Description |
| --- | --- | --- | --- |
| `/assets/img/projects/sentrisafe/dashboard.jpg` | Operations Dashboard | Dashboard | Track crime report totals, failed login attempts, and system quick links from one command center. |
| `/assets/img/projects/sentrisafe/ai_crime_map.jpg` | AI Crime Map | Map Intelligence | View location-based crime reports in an embedded map interface for faster incident awareness. |
| `/assets/img/projects/sentrisafe/crime_report_management.jpg` | Crime Report Management | Reports | Review and manage tabular crime report records with searchable operational history. |
| `/assets/img/projects/sentrisafe/approval_management.jpg` | Approval Management | User Access | Handle registration requests and approve legitimate users before they access the ecosystem. |
| `/assets/img/projects/sentrisafe/role_management.jpg` | Role Management | RBAC | Control role assignments so administrators can enforce the correct permissions for each account. |
| `/assets/img/projects/sentrisafe/announcement_management.jpg` | Announcement Management | Broadcasts | Publish announcements from the web API admin panel to connected mobile application users. |

---

## 4. Netsworks Inc.

- **Live URL:** https://netsworksinc.com
- **Type:** Corporate Website
- **Tags:** HTML/CSS, JavaScript, Bootstrap, PHP
- **Description:** Professional corporate landing page for a technology company. Clean, modern design built to establish credibility, showcase services, and drive client engagement through structured content and CTA flows.

### Screenshots

No screenshots captured yet.

---

## 5. Rowescroft Cafe

- **Live URL:** https://rowescroft.com
- **Type:** Business Landing Page
- **Tags:** HTML/CSS, JavaScript, Bootstrap, PHP Mail
- **Description:** Full-featured cafe landing page for a Calamba, Laguna coffee shop blending artisanal coffee with preserved floral arrangements. Includes menu showcase, event booking, gallery, team profiles, and contact form.

### Screenshots

No screenshots captured yet.

---

## 6. Madesan Home Builders

- **Live URL:** https://madesanbuilders.com
- **Type:** Business Landing Page
- **Tags:** HTML/CSS, JavaScript, Bootstrap, Contact Forms
- **Description:** Corporate landing page for Madesan Home Builders Inc., a licensed contractor in Silang, Cavite. Showcases architectural design, construction portfolio (10+ projects), financing assistance, and contact flow.

### Screenshots

No screenshots captured yet.

---

## GitHub repos

| Name | URL | Description | Language |
| --- | --- | --- | --- |
| SaktoSpace | https://github.com/Zarathustra09/SaktoSpace | Augmented Reality e-commerce mobile app. Visualize furniture in your space with AR before buying. | Dart |
| SaktoSpaceAPI | https://github.com/Zarathustra09/SaktoSpaceAPI | Laravel backend API powering the SaktoSpace AR e-commerce platform. RESTful endpoints for product management and AR assets. | Blade / Laravel |
| sentrisafe | https://github.com/Zarathustra09/sentrisafe | AI-driven safety routing app using Google Maps. Intelligent navigation with community-reported hazard awareness. | Dart |
| Couplay | https://github.com/Zarathustra09/Couplay | Flutter mobile application. A coupon and deals discovery platform connecting users to local business promotions. | Dart |
| OptiManage | https://github.com/Zarathustra09/OptiManage | Laravel-based management system with Blade templating. Comprehensive admin dashboard with role-based access and reporting. | Blade / Laravel |
| ProgressUp | https://github.com/Zarathustra09/ProgressUp | Laravel Blade application for tracking personal and team progress. Goal-setting and milestone management with visual progress indicators. | Blade / Laravel |

## Skills

- **Frontend:** HTML5 / CSS3, JavaScript, Vue.js, Tailwind CSS, Bootstrap, React (basics), Anime.js
- **Backend:** PHP, Laravel, Blade Templates, REST APIs, Auth & RBAC
- **Mobile & AR:** Flutter, Dart, ARKit / ARCore, WebAR
- **Database & Cloud:** MySQL, PostgreSQL, Google Cloud, Google Maps API, Firebase
- **Tools & DevOps:** Git / GitHub, Linux / cPanel, Deployment & Hosting, Composer / npm, Postman, Figma

## About highlights

- Reservation Management Systems with analytics dashboards
- AI-powered applications using Google Maps & route intelligence
- Augmented Reality web and mobile applications (Flutter/Dart)
- Business & corporate landing pages for real clients
- Custom admin dashboards with role-based access control
- Full deployment pipeline - from dev to live production
