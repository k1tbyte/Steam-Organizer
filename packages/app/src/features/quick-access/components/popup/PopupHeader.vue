<script setup lang="ts">
import { type Tone, TwButton, TwDot, tip } from '@tweak/ui'
import { useI18n } from 'vue-i18n'
import AppLogo from '#components/AppLogo.vue'

defineProps<{ unlocked: boolean; syncDot: { color: Tone; label: string } | null }>()
defineEmits<{ openApp: []; lock: [] }>()

const { t } = useI18n()
</script>

<template>
    <header class="flex h-12 shrink-0 items-center gap-2 border-b border-stroke-1 pr-2 pl-3.5">
        <AppLogo class="size-5" />
        <span class="font-semibold text-13.5 tracking-title text-fg-1">{{ t('Steam Organizer') }}</span>
        <span class="flex-1" />
        <TwDot v-if="syncDot" v-bind="tip(syncDot.label)" :tone="syncDot.color" class="mr-1.5" />
        <TwButton v-bind="tip(t('Open full app'))" icon="icon-[lucide--app-window]" square size="sm" variant="ghost" class="text-fg-3!" :aria-label="t('Open full app')" @click="$emit('openApp')" />
        <TwButton v-if="unlocked" v-bind="tip(t('Lock vault'))" icon="icon-[lucide--lock]" square size="sm" variant="ghost" class="text-fg-3!" :aria-label="t('Lock vault')" @click="$emit('lock')" />
    </header>
</template>
