<script setup lang="ts">
import type { Look, Picture } from '#core'

import { usePresetPreview } from '../composables/usePresetPreview'

const props = defineProps<{ look: Look; image: Picture | null }>()
const { theme, picture } = usePresetPreview(props)
</script>

<!-- A corner of the app in the look's own theme, drawn small. -->
<template>
    <span v-bind="theme" class="preview">
        <span class="stage" :style="picture" />
        <span class="window tw-panel flex flex-col gap-u-3 p-u-5">
            <span class="flex items-center gap-u-3">
                <span class="size-4 shrink-0 rounded-full bg-accent" />
                <span class="line w-[38%] bg-fg-2" />
            </span>
            <span class="line w-[88%]" />
            <span class="line w-[62%]" />
            <span class="h-6 w-[34%] rounded bg-accent" />
        </span>
    </span>
</template>

<style scoped>
.preview {
    position: relative;
    display: block;
    overflow: hidden;
    aspect-ratio: 16 / 9;
    border-radius: var(--radius-sm);
}
.preview::after {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: inherit;
    box-shadow: inset 0 0 0 1px var(--stroke-1);
    pointer-events: none;
}
.stage {
    position: absolute;
    inset: 0;
    background: var(--stage);
}
/* Out of the tile, so the blur does not fade at its edges. */
[data-stage='image'] > .stage {
    inset: -0.75rem;
}
.window {
    position: absolute;
    zoom: 0.4;
    inset: 30% 12% -16%;
    border-radius: var(--radius-lg);
    /* A nested face drops its blur; this one has a stage of its own. */
    backdrop-filter: var(--panel-backdrop);
}
.line {
    height: 0.625rem;
    border-radius: var(--radius-full);
    background: var(--text-4);
}
</style>
