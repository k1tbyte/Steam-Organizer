<script setup lang="ts">
import { TwButton, TwIcon, TwSlider } from '@tweak/ui'
import { useI18n } from 'vue-i18n'
import CardFootnote from '#components/CardFootnote.vue'

import { BLUR_MAX, DIM_MAX } from '#core'

defineProps<{
    name: string
    hasCustomImage: boolean
    suggestGlass: boolean
}>()
const blur = defineModel<number>('blur', { required: true })
const dim = defineModel<number>('dim', { required: true })
defineEmits<{ upload: []; useSample: []; useGlass: [] }>()

const { t } = useI18n()
</script>

<template>
    <div class="flex flex-col gap-3 rounded bg-neutral-soft px-3.5 py-3">
        <div class="flex items-center gap-2">
            <TwIcon name="icon-[lucide--image]" class="text-15 text-fg-3" />
            <span class="min-w-0 flex-1 truncate text-13 text-fg-1">{{ name }}</span>
            <TwButton v-if="hasCustomImage" size="sm" variant="ghost" @click="$emit('useSample')">
                {{ t('Use sample') }}
            </TwButton>
            <TwButton icon="icon-[lucide--upload]" size="sm" variant="outline" @click="$emit('upload')">
                {{ t('Upload image…') }}
            </TwButton>
        </div>
        <div class="grid grid-cols-[3rem_minmax(0,1fr)_3rem] items-center gap-3">
            <span class="text-12.5 text-fg-2">{{ t('Blur') }}</span>
            <TwSlider v-model="blur" :min="0" :max="BLUR_MAX" :step="2" :aria-label="t('Blur')" />
            <span class="text-right font-medium font-mono text-12 text-fg-2">{{ t('{value}px', { value: blur }) }}</span>
        </div>
        <div class="grid grid-cols-[3rem_minmax(0,1fr)_3rem] items-center gap-3">
            <span class="text-12.5 text-fg-2">{{ t('Dim') }}</span>
            <TwSlider v-model="dim" :min="0" :max="DIM_MAX" :step="5" :aria-label="t('Dim')" />
            <span class="text-right font-medium font-mono text-12 text-fg-2">{{ dim }}%</span>
        </div>
        <CardFootnote v-if="suggestGlass" dashed>
            <span class="flex-1">{{ t('Cards read best on images with the Glass surface') }}</span>
            <TwButton size="sm" variant="ghost" tone="accent" @click="$emit('useGlass')">
                {{ t('Use Glass') }}
            </TwButton>
        </CardFootnote>
        <span class="text-12 text-fg-3">
            {{ t('Stays on this device. Not synced or saved in the vault.') }}
        </span>
    </div>
</template>
