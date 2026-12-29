<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
    defineProps<{
        /** Filled fraction, 0 to 1. */
        value: number
        /** Diameter in px. */
        size?: number
        /** Ring width in px; 0 draws a filled pie. */
        thickness?: number
    }>(),
    { size: 16, thickness: 0 },
)

const style = computed(() => ({
    '--ring-p': `${Math.min(1, Math.max(0, props.value)) * 100}%`,
    '--ring-size': `${props.size}px`,
    '--ring-t': `${props.thickness}px`,
}))
</script>

<template>
    <span class="countdown" :data-hollow="thickness > 0 || undefined" :style="style" aria-hidden="true">
        <span class="relative"><slot /></span>
    </span>
</template>

<style scoped>
.countdown {
    position: relative;
    display: inline-grid;
    flex-shrink: 0;
    place-items: center;
    width: var(--ring-size);
    height: var(--ring-size);
}
.countdown::before {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: 50%;
    background: conic-gradient(var(--accent-base) var(--ring-p), var(--stroke-2) 0);
}
/* The hole is a mask on the arc alone, so the ring sits on any surface and the slot stays visible. */
.countdown[data-hollow]::before {
    mask: radial-gradient(
        circle farthest-side,
        transparent calc(100% - var(--ring-t)),
        var(--text-1) calc(100% - var(--ring-t) + 0.5px)
    );
}
</style>
