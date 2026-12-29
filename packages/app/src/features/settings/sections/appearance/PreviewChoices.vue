<script setup lang="ts" generic="K extends 'surface' | 'background'">
import { TwIcon, TwRadioCard, TwRadioGroup } from '@tweak/ui'

import { lookTheme, type PrefValue, useLook } from '#core'

const props = defineProps<{
    kind: K
    options: { value: PrefValue<K>; label: string; icon?: string }[]
}>()

const model = defineModel<PrefValue<K>>({ required: true })

const { look } = useLook()
// The device's look with one choice changed; a surface shows on a stage with something behind it.
const themeOf = (value: PrefValue<K>) =>
    lookTheme({
        ...look.value,
        ...(props.kind === 'surface' && { background: 'noisy' }),
        [props.kind]: value,
    })
</script>

<template>
    <TwRadioGroup
        v-model="model"
        orientation="horizontal"
        class="grid"
        :class="kind === 'surface' ? 'grid-cols-3 gap-2.5' : 'grid-cols-5 gap-2'">
        <TwRadioCard
            v-for="option in options"
            :key="option.value"
            :value="option.value"
            class="flex-col items-stretch gap-2 px-1.5 pt-1.5 pb-2.25">
            <span v-bind="themeOf(option.value)" class="preview" :class="kind === 'surface' ? 'h-17' : 'h-13'">
                <span v-if="kind === 'surface'" class="preview-card tw-panel" />
            </span>
            <span class="flex items-center justify-center gap-1.25 font-medium text-13 text-fg-1 sm:justify-start sm:px-1">
                <TwIcon v-if="option.icon" :name="option.icon" class="text-13 text-fg-3 max-sm:hidden" />
                {{ option.label }}
            </span>
        </TwRadioCard>
    </TwRadioGroup>
</template>

<style scoped>
.preview {
    position: relative;
    display: block;
    overflow: hidden;
    border-radius: var(--radius-sm);
    background: var(--stage);
    box-shadow: inset 0 0 0 1px var(--stroke-1);
}
.preview-card {
    position: absolute;
    inset: 1rem 0.875rem -0.5rem;
    border-radius: var(--radius-lg);
    /* The settings window is a face too, and a nested face drops its blur; this one has a stage of its own. */
    backdrop-filter: var(--panel-backdrop);
}
</style>
