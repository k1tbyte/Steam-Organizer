<script setup lang="ts">
import { TwBadge, TwIcon, TwRadioCard } from '@tweak/ui'
import { useI18n } from 'vue-i18n'

import type { StorageOption } from '../../../composables/onboarding/useVaultStep'

defineProps<{ option: StorageOption }>()
const { t } = useI18n()
</script>

<template>
    <TwRadioCard
        :value="option.value"
        :icon="option.icon"
        :disabled="option.unavailable !== undefined"
        class="backdrop-filter-(--panel-backdrop)">
        <template #label>
            {{ option.title }}
            <TwBadge v-if="option.recommended" tone="accent" class="text-11! max-lg:hidden" :label="t('Recommended')" />
        </template>
        <template #description>
            <span class="text-12.5 text-fg-3 leading-[1.4]">{{ option.description }}</span>
            <span v-if="option.unavailable" class="type-hint flex items-center gap-1.5 text-fg-2">
                <TwIcon name="icon-[lucide--circle-alert]" aria-hidden="true" />
                {{ option.unavailable }}
            </span>
        </template>
    </TwRadioCard>
</template>
