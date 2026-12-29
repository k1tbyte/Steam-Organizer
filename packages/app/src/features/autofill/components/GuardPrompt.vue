<script setup lang="ts">
import { TwButton, TwIcon } from '@tweak/ui'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import AppLogo from '#components/AppLogo.vue'
import CountdownRing from '#components/CountdownRing.vue'

import type { PickerAccount } from '#features/quick-access'
import { GUARD_PERIOD_S, useGuardCountdown } from '#features/steam-guard'

defineProps<{
    account?: PickerAccount
    filled: boolean
    /** Set when the code cannot be filled: what blocks it, and the button that fixes it, else what to do instead. */
    notice?: { title: string; hint: string; action?: string }
}>()

defineEmits<{ fill: []; unlock: []; dismiss: [] }>()

const { t } = useI18n()
const { remaining } = useGuardCountdown()
const seconds = computed(() => Math.round(remaining.value * GUARD_PERIOD_S))
</script>

<template>
    <div
        role="dialog"
        :aria-label="t('Steam Guard code')"
        class="tw-pop rounded overflow-hidden pointer-events-auto fixed flex min-w-87 items-center justify-center gap-2.5 py-1.5 pr-1.5 pl-2 whitespace-nowrap">
        <AppLogo class="ml-0.5 size-4.5" />
        <template v-if="notice">
            <span class="flex min-w-0 flex-col">
                <span class="font-semibold text-13 text-fg-1">{{ notice.title }}</span>
                <span v-if="!notice.action" class="max-w-72 text-12 whitespace-normal text-fg-3">{{ notice.hint }}</span>
            </span>
            <TwButton v-if="notice.action" tone="accent" size="sm" @click="$emit('unlock')">{{ notice.action }}</TwButton>
        </template>
        <template v-else>
            <span class="text-13 text-fg-3">{{ t('Code for') }}</span>
            <span class="font-semibold text-13 text-fg-1">{{ account?.nickname }}</span>
            <span class="h-4.5 w-px bg-stroke-2" />
            <CountdownRing :value="remaining" :size="14" />
            <span class="font-mono text-12 text-fg-3">{{ t('{seconds}s', { seconds }) }}</span>
            <TwButton tone="accent" size="sm" @click="$emit('fill')">
                <TwIcon v-if="filled" name="icon-[lucide--check]" />
                {{ filled ? t('Filled') : t('Fill code') }}
            </TwButton>
        </template>
        <TwButton icon="icon-[lucide--x]" square size="sm" variant="ghost" class="text-fg-3!" :aria-label="t('Dismiss')" @click="$emit('dismiss')" />
    </div>
</template>
