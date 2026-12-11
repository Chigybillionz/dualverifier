<template>
  <div class="bg-obsidian-900/80 border-b border-white/6 py-3 px-4 sm:px-6 backdrop-blur-md">
    <div class="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
      <div class="flex items-center space-x-2 text-xs font-sans shrink-0">
        <span class="flex h-2 w-2 relative">
          <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-violet-400 opacity-75"></span>
          <span class="relative inline-flex rounded-full h-2 w-2 bg-violet-500"></span>
        </span>
        <span class="font-bold text-slate-200">⚗️ 1-Click Test Lab</span>
        <span class="text-[11px] text-slate-400 hidden xl:inline">Instant interactive fraud & settlement scenarios</span>
      </div>

      <div class="flex flex-wrap items-center gap-2 w-full md:w-auto">
        <button
          @click="$emit('select-preset', 'demo-1-valid-gtb-150k')"
          type="button"
          :class="[
            'inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-full text-xs font-sans font-semibold transition-all shrink-0 active:scale-95',
            activePresetId === 'demo-1-valid-gtb-150k'
              ? 'bg-emerald-500 text-slate-950 ring-2 ring-emerald-400 ring-offset-2 ring-offset-obsidian-900'
              : 'bg-emerald-950/40 hover:bg-emerald-900/60 text-emerald-300 border border-emerald-600/40'
          ]"
        >
          <span class="w-2 h-2 rounded-full" :class="activePresetId === 'demo-1-valid-gtb-150k' ? 'bg-slate-950' : 'bg-emerald-400'"></span>
          <span>1. Valid ₦150k</span>
        </button>

        <button
          @click="$emit('select-preset', 'demo-2-fake-opay-alert')"
          type="button"
          :class="[
            'inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-full text-xs font-sans font-semibold transition-all shrink-0 active:scale-95',
            activePresetId === 'demo-2-fake-opay-alert'
              ? 'bg-rose-500 text-white ring-2 ring-rose-400 ring-offset-2 ring-offset-obsidian-900'
              : 'bg-rose-950/40 hover:bg-rose-900/60 text-rose-300 border border-rose-600/40'
          ]"
        >
          <span class="w-2 h-2 rounded-full" :class="activePresetId === 'demo-2-fake-opay-alert' ? 'bg-white' : 'bg-rose-400'"></span>
          <span>2. Fake Canva</span>
        </button>

        <button
          @click="$emit('select-preset', 'demo-4-reused-receipt-replay')"
          type="button"
          :class="[
            'inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-full text-xs font-sans font-semibold transition-all shrink-0 active:scale-95',
            activePresetId === 'demo-4-reused-receipt-replay'
              ? 'bg-amber-500 text-slate-950 ring-2 ring-amber-400 ring-offset-2 ring-offset-obsidian-900'
              : 'bg-amber-950/40 hover:bg-amber-900/60 text-amber-300 border border-amber-600/40'
          ]"
        >
          <span class="w-2 h-2 rounded-full" :class="activePresetId === 'demo-4-reused-receipt-replay' ? 'bg-slate-950' : 'bg-amber-400'"></span>
          <span>4. Replay Trap</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  activePresetId?: string | null;
}>();

defineEmits<{
  (e: 'select-preset', presetId: string): void;
  (e: 'trigger-replay'): void;
}>();
</script>