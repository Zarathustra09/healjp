import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import type { Project } from '@/types/portfolio'

export const useProjectsStore = defineStore('projects', () => {
  const projects = ref<Project[]>([
    {
      slug: 'alberto-mansion',
      title: 'Alberto Mansion Museum',
      type: 'Reservation System',
      summary: 'Visitor and reservation management for a historic colonial landmark.',
      tech: ['Laravel', 'Blade', 'MySQL', 'PHP', 'Bootstrap'],
      liveUrl: 'https://albertomansionbinan.com',
      screenshots: [
        { src: '/assets/img/projects/alberto/dashboard.jpg', title: 'Museum Dashboard', badge: 'Analytics' },
        { src: '/assets/img/projects/alberto/reservation_management.jpg', title: 'Reservation Management', badge: 'Reservations' },
        { src: '/assets/img/projects/alberto/event_management.jpg', title: 'Event Management', badge: 'Events' },
        { src: '/assets/img/projects/alberto/artifact_management.jpg', title: 'Artifact Management', badge: 'Collections' },
        { src: '/assets/img/projects/alberto/gallery_management.jpg', title: 'Gallery Management', badge: 'CMS' },
        { src: '/assets/img/projects/alberto/guest_event.jpg', title: 'Guest Events View', badge: 'Guest Portal' },
        { src: '/assets/img/projects/alberto/guest_gallery.jpg', title: 'Guest Gallery View', badge: 'Public Gallery' },
        { src: '/assets/img/projects/alberto/landing_page.jpg', title: 'Landing Page Experience', badge: 'Showcase' },
      ],
    },
    {
      slug: 'saktospace',
      title: 'SaktoSpace — AR E-Commerce',
      type: 'Augmented Reality',
      summary: 'AR shopping platform for visualizing furniture before you buy.',
      tech: ['Flutter', 'Dart', 'Laravel', 'ARKit/ARCore', 'Blade'],
      liveUrl: 'https://saktospace.com',
      screenshots: [
        { src: '/assets/img/projects/saktospace/dashboard.jpg', title: 'SaaS Analytics Dashboard', badge: 'Dashboard' },
        { src: '/assets/img/projects/saktospace/ar_product_management.jpg', title: 'AR Product Management', badge: 'Products' },
        { src: '/assets/img/projects/saktospace/category_management.jpg', title: 'Category Management', badge: 'Catalog' },
        { src: '/assets/img/projects/saktospace/order_management.jpg', title: 'Order Management', badge: 'Orders' },
        { src: '/assets/img/projects/saktospace/payment_history.jpg', title: 'Payment History', badge: 'Payments' },
        { src: '/assets/img/projects/saktospace/promotion_management.jpg', title: 'Promotion Management', badge: 'Promotions' },
      ],
    },
    {
      slug: 'sentrisafe',
      title: 'SentriSafe — AI Safety Routing',
      type: 'AI + Google Maps',
      summary: 'AI-driven safety navigation with multi-language support.',
      tech: ['Flutter', 'Laravel', 'Google Maps API', 'AI/ML', 'i18n'],
      liveUrl: 'https://sentrisafe.net',
      screenshots: [
        { src: '/assets/img/projects/sentrisafe/dashboard.jpg', title: 'Operations Dashboard', badge: 'Dashboard' },
        { src: '/assets/img/projects/sentrisafe/ai_crime_map.jpg', title: 'AI Crime Map', badge: 'Map Intelligence' },
        { src: '/assets/img/projects/sentrisafe/crime_report_management.jpg', title: 'Crime Report Management', badge: 'Reports' },
        { src: '/assets/img/projects/sentrisafe/approval_management.jpg', title: 'Approval Management', badge: 'User Access' },
        { src: '/assets/img/projects/sentrisafe/role_management.jpg', title: 'Role Management', badge: 'RBAC' },
        { src: '/assets/img/projects/sentrisafe/announcement_management.jpg', title: 'Announcement Management', badge: 'Broadcasts' },
      ],
    },
    {
      slug: 'netsworks',
      title: 'Netsworks Inc.',
      type: 'Corporate Website',
      summary: 'Professional landing page built to establish credibility and drive engagement.',
      tech: ['HTML/CSS', 'JavaScript', 'Bootstrap', 'PHP'],
      liveUrl: 'https://netsworksinc.com',
      screenshots: [],
    },
    {
      slug: 'rowescroft',
      title: 'Rowescroft Cafe',
      type: 'Business Landing Page',
      summary: 'Cafe landing page blending artisanal coffee with floral arrangements.',
      tech: ['HTML/CSS', 'JavaScript', 'Bootstrap', 'PHP Mail'],
      liveUrl: 'https://rowescroft.com',
      screenshots: [],
    },
    {
      slug: 'madesan',
      title: 'Madesan Home Builders',
      type: 'Business Landing Page',
      summary: 'Corporate site for a licensed contractor showcasing a real construction portfolio.',
      tech: ['HTML/CSS', 'JavaScript', 'Bootstrap', 'Contact Forms'],
      liveUrl: 'https://madesanbuilders.com',
      screenshots: [],
    },
  ])

  const activeSlug = ref(projects.value[0]!.slug)

  const activeProject = computed(
    () => projects.value.find((project) => project.slug === activeSlug.value) ?? projects.value[0]!,
  )

  function setActiveProject(slug: string) {
    activeSlug.value = slug
  }

  function getBySlug(slug: string) {
    return projects.value.find((project) => project.slug === slug)
  }

  return { projects, activeSlug, activeProject, setActiveProject, getBySlug }
})
