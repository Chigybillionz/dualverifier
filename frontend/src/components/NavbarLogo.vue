<template>
  <!-- Desktop / Tablet Top Bar -->
  <header class="hidden md:block border-b border-white/6 bg-obsidian-900/70 backdrop-blur-xl sticky top-0 z-40">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
      <!-- Brand -->
      <div class="flex items-center space-x-3 shrink-0">
        <a href="#" class="flex items-center group">
          <div class="h-9 w-9 rounded-xl bg-violet-600 flex items-center justify-center shadow-md shadow-violet-500/30">
            <svg class="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
          <span class="ml-2.5 text-lg font-display font-bold text-white">DualVerifier</span>
        </a>
      </div>

      <!-- Centered Pill Nav -->
      <nav class="flex items-center p-1 rounded-full bg-surface-1 border border-white/6 gap-1">
        <button
          @click="$emit('update:activeRail', 'LOCAL_BANK')"
          type="button"
          class="px-3.5 py-1.5 rounded-full text-xs font-sans font-semibold transition-all flex items-center space-x-1.5"
          :class="activeRail === 'LOCAL_BANK' ? 'bg-violet-600 text-white shadow-md shadow-violet-500/30' : 'text-slate-400 hover:text-white hover:bg-white/5'"
        >
          <span class="w-1.5 h-1.5 rounded-full" :class="activeRail === 'LOCAL_BANK' ? 'bg-emerald-400' : 'bg-slate-500'"></span>
          <span>Bank Receipt Verifier</span>
          <span class="text-[10px] opacity-75 font-mono px-1.5 py-0.2 rounded bg-black/30">NIBSS</span>
        </button>
        <button
          @click="$emit('open-history')"
          type="button"
          class="px-3.5 py-1.5 rounded-full text-xs font-sans font-semibold text-slate-400 hover:text-white hover:bg-white/5 transition-all flex items-center space-x-1.5"
        >
          <span>◷</span><span>My History</span>
        </button>
        <button
          @click="$emit('open-guide')"
          type="button"
          class="px-3.5 py-1.5 rounded-full text-xs font-sans font-semibold text-slate-400 hover:text-white hover:bg-white/5 transition-all flex items-center space-x-1.5"
        >
          <span>ⓘ</span><span>How It Works</span>
        </button>
        <button
          @click="$emit('open-ledger')"
          type="button"
          class="px-3.5 py-1.5 rounded-full text-xs font-sans font-semibold text-slate-400 hover:text-white hover:bg-white/5 transition-all flex items-center space-x-1.5"
        >
          <span>🔗</span><span>On-Chain Anchors</span>
          <span v-if="memoCount > 0" class="px-1.5 py-0.2 rounded-full bg-surface-2 text-slate-300 text-[10px] font-mono">{{ memoCount }}</span>
        </button>
      </nav>

      <!-- Right: DID pill -->
      <div class="shrink-0">
        <button
          @click="$emit('open-did-account')"
          type="button"
          class="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-surface-1 hover:bg-surface-2 text-slate-200 border border-white/6 hover:border-violet-500/50 text-xs font-mono transition-all active:scale-95"
        >
          <span class="w-2 h-2 rounded-full" :class="isDeveloper ? 'bg-amber-400' : 'bg-emerald-400'"></span>
          <span class="font-bold text-violet-400">{{ currentUser?.displayName ? currentUser.displayName.split(' ')[0] : 'Alice' }}</span>
          <span class="text-slate-400 font-mono text-[11px] truncate max-w-[90px]">
            {{ currentUser?.did ? currentUser.did.slice(0, 12) + '...' : 'did:key...' }}
          </span>
        </button>
      </div>
    </div>
  </header>

  <!-- Mobile Compact Header -->
  <header class="md:hidden border-b border-white/6 bg-obsidian-900/80 backdrop-blur-xl sticky top-0 z-40">
    <div class="px-4 pt-3 pb-2">
      <div class="flex items-center justify-between mb-2">
        <div class="flex items-center space-x-2">
          <div class="h-8 w-8 rounded-lg bg-violet-600 flex items-center justify-center shadow-md shadow-violet-500/30">
            <svg class="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
          <span class="text-sm font-sans font-semibold text-slate-300">NIBSS Verifier</span>
        </div>
        <button
          @click="$emit('open-did-account')"
          type="button"
          class="inline-flex items-center space-x-1.5 px-2.5 py-1.5 rounded-full bg-surface-1 border border-white/6 text-xs font-mono"
        >
          <span class="w-2 h-2 rounded-full bg-emerald-400"></span>
          <span class="font-bold text-violet-400">{{ currentUser?.displayName ? currentUser.displayName.split(' ')[0] : 'Alice' }}</span>
          <span class="text-slate-400 text-[11px]">did:key...</span>
        </button>
      </div>
      <h1 class="text-2xl font-display font-black text-white leading-tight">DualVerifier</h1>
      <p class="text-xs text-slate-400 font-sans">Bank Receipt Verifier</p>
    </div>
  </header>
</template>

<script setup lang="ts">
import { currentUser, isDeveloper } from '../utils/auth';

defineProps<{
  activeRail: 'LOCAL_BANK';
  memoCount: number;
  userHistoryCount?: number;
}>();

defineEmits<{
  (e: 'update:activeRail', rail: 'LOCAL_BANK'): void;
  (e: 'open-ledger'): void;
  (e: 'open-guide'): void;
  (e: 'open-history'): void;
  (e: 'open-did-account'): void;
}>();
</script>