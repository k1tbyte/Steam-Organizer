<script setup lang="ts">
import { useI18n } from 'vue-i18n'

defineProps<{ swatches: readonly { hue: number; name: string; picked: boolean }[] }>()
const emit = defineEmits<{ pick: [hue: number] }>()

const { t } = useI18n()
</script>

<template>
    <fieldset class="flex items-center gap-2.25">
        <legend class="sr-only">{{ t('Color') }}</legend>
        <button
            v-for="swatch in swatches"
            :key="swatch.hue"
            type="button"
            :aria-pressed="swatch.picked"
            :aria-label="swatch.name"
            class="swatch tag-dot touch-target size-4 cursor-pointer rounded-full"
            :style="{ '--hue': swatch.hue }"
            @click="emit('pick', swatch.hue)" />
    </fieldset>
</template>

<style scoped>
.swatch {
    position: relative;
}
/* A hollow ring, as the float under the gap can be blur alone; the outline is the focus's. */
.swatch[aria-pressed='true']::before {
    content: '';
    position: absolute;
    inset: -3.5px;
    border: 1.5px solid var(--text-1);
    border-radius: inherit;
}
</style>
