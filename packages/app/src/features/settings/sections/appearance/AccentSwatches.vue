<script setup lang="ts">
import { tip } from '@tweak/ui'
import { ACCENT_PRESETS } from '#core'

const model = defineModel<string>({ required: true })
</script>

<template>
    <fieldset class="m-0 flex gap-3 border-0 p-0 pr-1">
        <button
            v-for="(color, name) in ACCENT_PRESETS"
            :key="name"
            v-bind="tip(color)"
            type="button"
            :aria-label="name"
            :aria-pressed="model === color"
            class="swatch size-6 cursor-pointer rounded-full"
            :data-selected="model === color || undefined"
            :style="{ background: color }"
            @click="model = color" />
    </fieldset>
</template>

<style scoped>
/* A hollow ring: a gap painted with --pop-fill would let the ring bleed through a translucent panel. */
.swatch {
    position: relative;
}
.swatch::after {
    content: '';
    position: absolute;
    inset: -4px;
    border: 2px solid transparent;
    border-radius: inherit;
    transition: border-color var(--dur-fast) var(--ease-out);
}
.swatch[data-selected]::after {
    border-color: var(--text-1);
}
</style>
