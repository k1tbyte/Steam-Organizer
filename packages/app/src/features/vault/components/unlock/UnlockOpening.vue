<script setup lang="ts">
import { TwCallout, TwIconTile } from '@tweak/ui'
import { useI18n } from 'vue-i18n'
import { useDesktopLayout } from '#core'

defineProps<{ vaultName: string }>()
const { t } = useI18n()
const desktop = useDesktopLayout()
</script>

<template>
    <TwCallout
        v-if="desktop"
        tone="success"
        role="status"
        icon="icon-[lucide--circle-check]"
        :title="t('Unlocked · opening {vault}', { vault: vaultName })" />
    <div v-else class="flex min-h-0 flex-1 flex-col items-center justify-center gap-3 px-5 pb-15">
        <TwIconTile icon="icon-[lucide--check]" size="lg" round tone="success" class="size-20! *:size-7!" />
        <span class="font-title text-20 text-fg-1">{{ t('Unlocked') }}</span>
        <span class="text-14 text-fg-3">{{ t('Opening {vault}', { vault: vaultName }) }}</span>
    </div>
</template>
