import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import type { Panel } from '@/types/portfolio'

const heroWords = ['Code.', 'Craft.', 'Clarity.']

export const useDeckStore = defineStore('deck', () => {
  const panels = ref<Panel[]>([
    {
      id: 'intro',
      navLabel: 'Intro',
      title: 'Code. Craft. Clarity.',
      paragraphs: [],
      media: 'https://placehold.co/1920x1080/080808/f4f4f1?text=Joshua+Pardo',
    },
    {
      id: 'web',
      navLabel: 'Web Development',
      kicker: '01',
      kickerLabel: 'Web Development',
      title: 'Digital solutions with substance',
      paragraphs: [
        "Good web development doesn't start with the first line of code for me — it starts with understanding what's actually needed. I want to know what the goal is, what constraints sit behind it, and what a solution looks like that doesn't just work today, but still holds up months from now.",
        "So I take the time to look closely at the technical landscape before deciding on an approach. I pair solid technical judgment with a clear sense for usability, performance, and structure that scales.",
        "AI and automation are part of that toolkit now, too — not because every task needs it, but because the right tooling can simplify a process, cut out repetitive work, and open up possibilities that weren't there before. I'm especially drawn to solutions where the complexity lives in the background and the experience stays simple.",
        'My goal is software that works reliably, creates real value, and keeps making sense a year from now. Complexity is fine under the hood — using it shouldn\'t be.',
      ],
      media: 'https://placehold.co/1920x1080/0a0a0a/f4f4f1?text=Web+Development',
      mobileObjectPosition: '80% center',
    },
    {
      id: 'work',
      navLabel: 'Selected Work',
      kicker: '02',
      kickerLabel: 'Selected Work',
      title: 'Things I have actually shipped',
      paragraphs: [
        "A handful of the projects I've built end-to-end — from database schema to the interface someone actually clicks through. Each one started as a real problem for a real user, not a portfolio exercise.",
        "I care about the parts that don't show up in a screenshot: clean data models, sensible permissions, and interfaces that hold up once real people start using them daily.",
      ],
      media: 'https://placehold.co/1920x1080/0a0a0a/f4f4f1?text=Selected+Work',
      mobileObjectPosition: '72% center',
    },
    {
      id: 'about',
      navLabel: 'About',
      kicker: '03',
      kickerLabel: 'About',
      title: 'Code, curiosity, and the long way round',
      paragraphs: [
        "I'm Joshua, a full-stack developer from Biñan, Laguna, and someone who tends to meet a new idea by picking it apart to see how it works.",
        "Most of my time goes into building web applications — Laravel and PHP on the backend, Vue and TypeScript on the front — but I'm just as interested in the systems around the code: how a database is shaped, how a deploy is put together, how a team's workflow holds up under pressure.",
        "I don't chase every new framework that shows up. What matters to me is whether something actually solves a problem, makes a workflow less painful, or lets me build something more reliable than what came before.",
        "Outside of that, I'm usually still tinkering — reading through documentation for fun, rebuilding a small tool a cleaner way, or just poking at something new to see what it's good for.",
      ],
      media: 'https://placehold.co/1920x1080/0a0a0a/f4f4f1?text=About',
      mobileObjectPosition: '72% center',
    },
    {
      id: 'contact',
      navLabel: 'Contact',
      kicker: '04',
      kickerLabel: 'Contact',
      title: "Let's build something",
      paragraphs: [
        "If you have a project in mind, a role to fill, or just a question about something I've built, I'd like to hear from it.",
        "The fastest way to reach me is email — I read everything and reply personally.",
      ],
      media: 'https://placehold.co/1920x1080/0a0a0a/f4f4f1?text=Contact',
      mobileObjectPosition: '84% center',
    },
  ])

  const activeIndex = ref(0)
  const isMenuOpen = ref(false)
  const isLoading = ref(true)
  const heroWordIndex = ref(0)

  const activePanel = computed(() => panels.value[activeIndex.value]!)
  const activeHeroWord = computed(() => heroWords[heroWordIndex.value % heroWords.length])
  const progress = computed(() =>
    panels.value.length > 1 ? activeIndex.value / (panels.value.length - 1) : 0,
  )
  const canPrev = computed(() => activeIndex.value > 0)
  const canNext = computed(() => activeIndex.value < panels.value.length - 1)

  function goTo(index: number) {
    if (index < 0 || index >= panels.value.length) return
    activeIndex.value = index
    isMenuOpen.value = false
  }

  function next() {
    if (canNext.value) activeIndex.value += 1
  }

  function prev() {
    if (canPrev.value) activeIndex.value -= 1
  }

  function toggleMenu() {
    isMenuOpen.value = !isMenuOpen.value
  }

  function closeMenu() {
    isMenuOpen.value = false
  }

  function cycleHeroWord() {
    heroWordIndex.value = (heroWordIndex.value + 1) % heroWords.length
  }

  function finishLoading() {
    isLoading.value = false
  }

  return {
    panels,
    activeIndex,
    isMenuOpen,
    isLoading,
    heroWords,
    heroWordIndex,
    activePanel,
    activeHeroWord,
    progress,
    canPrev,
    canNext,
    goTo,
    next,
    prev,
    toggleMenu,
    closeMenu,
    cycleHeroWord,
    finishLoading,
  }
})
