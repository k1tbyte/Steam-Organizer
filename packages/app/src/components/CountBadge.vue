<script setup lang="ts">
import { useBump } from '#core'

const props = defineProps<{ count: string | number; tone: 'accent' | 'danger' }>()
const { bumping, settle } = useBump(() => props.count)
</script>

<!-- A count over a corner, placed by the caller; it bumps when it changes. -->
<template>
    <span
        class="pointer-events-none absolute flex h-4 min-w-4 items-center justify-center rounded-full bg-tone px-1.25 font-mono font-semibold text-10 text-tone-fg ring-2 ring-page"
        :class="bumping && 'animate-bump'"
        :data-tone="tone"
        @animationend="settle">
        {{ count }}
    </span>
</template>
