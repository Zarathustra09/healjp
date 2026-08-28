<script setup lang="ts">
import { Menu, X } from '@lucide/vue'
import { useDeckStore } from '@/stores/deck'

const deck = useDeckStore()

const contentPanels = deck.panels.filter((panel) => panel.id !== 'intro')
</script>

<template>
  <header
    class="fixed inset-x-0 top-0 z-30 grid grid-cols-[1fr_auto_1fr] items-center gap-3 p-5 sm:p-6"
  >
    <button
      type="button"
      class="glass btn btn-circle btn-ghost pointer-events-auto justify-self-start text-xs font-semibold tracking-widest text-base-content"
      aria-label="Back to intro"
      @click="deck.goTo(0)"
    >
      JP
    </button>

    <nav
      class="glass pointer-events-auto col-start-2 hidden max-w-[calc(100vw-13rem)] items-center gap-4 rounded-full px-4 py-2 lg:flex"
      aria-label="Sections"
    >
      <button
        v-for="(panel, index) in contentPanels"
        :key="panel.id"
        type="button"
        class="relative whitespace-nowrap py-1 text-xs font-medium tracking-wide text-base-content/60 transition-colors after:absolute after:inset-x-0 after:-bottom-2.5 after:h-px after:origin-center after:scale-x-0 after:bg-base-content after:transition-transform after:duration-200 hover:text-base-content"
        :class="{
          'text-base-content after:scale-x-100': deck.activePanel.id === panel.id,
        }"
        @click="deck.goTo(index + 1)"
      >
        {{ panel.navLabel }}
      </button>
    </nav>

    <button
      type="button"
      class="glass btn btn-circle btn-ghost pointer-events-auto col-start-2 justify-self-center text-base-content lg:hidden"
      :aria-expanded="deck.isMenuOpen"
      aria-controls="mobile-site-nav"
      :aria-label="deck.isMenuOpen ? 'Close menu' : 'Open menu'"
      @click="deck.toggleMenu()"
    >
      <X v-if="deck.isMenuOpen" class="size-5" />
      <Menu v-else class="size-5" />
    </button>

    <a
      href="mailto:joshua.pardo30@gmail.com"
      class="glass pointer-events-auto col-start-3 hidden justify-self-end rounded-full px-5 py-2.5 text-xs font-semibold tracking-wide text-base-content/85 transition-colors hover:text-base-content sm:inline-flex sm:items-center"
      aria-label="Email Joshua"
    >
      Contact
    </a>
  </header>

  <Transition name="menu-fade">
    <div
      v-if="deck.isMenuOpen"
      class="fixed inset-0 z-20 bg-base-100/70 backdrop-blur-sm lg:hidden"
      @click="deck.closeMenu()"
    ></div>
  </Transition>

  <Transition name="menu-fade">
    <nav
      v-if="deck.isMenuOpen"
      id="mobile-site-nav"
      class="glass fixed left-1/2 top-24 z-30 flex w-[min(90vw,20rem)] -translate-x-1/2 flex-col gap-1 rounded-2xl p-3 lg:hidden"
      aria-label="Sections"
    >
      <button
        v-for="(panel, index) in contentPanels"
        :key="panel.id"
        type="button"
        class="rounded-xl px-4 py-3 text-left text-sm font-medium text-base-content/70 transition-colors hover:bg-base-content/10 hover:text-base-content"
        :class="{ 'bg-base-content/10 text-base-content': deck.activePanel.id === panel.id }"
        @click="deck.goTo(index + 1)"
      >
        {{ panel.navLabel }}
      </button>
      <a
        href="mailto:joshua.pardo30@gmail.com"
        class="mt-1 rounded-xl px-4 py-3 text-left text-sm font-semibold text-primary"
      >
        Contact
      </a>
    </nav>
  </Transition>
</template>
