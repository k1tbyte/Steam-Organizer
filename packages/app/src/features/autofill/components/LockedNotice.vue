<script setup lang="ts">
import { TwButton, TwIcon, TwIconTile } from '@tweak/ui'

defineProps<{ title: string; hint: string; action?: string }>()
defineEmits<{ open: [] }>()
</script>

<template>
    <div class="flex flex-col items-center gap-3 px-6 py-7 text-center">
        <TwIconTile size="sm" icon="icon-[lucide--lock-keyhole]" class="text-fg-1" />
        <div class="flex flex-col gap-1">
            <span class="font-semibold text-13.5 text-fg-1">{{ title }}</span>
            <span class="text-12.5 leading-snug text-fg-3 text-pretty">{{ hint }}</span>
        </div>
        <TwButton v-if="action" tone="accent" size="sm" @click="$emit('open')">
            {{ action }}
            <TwIcon name="icon-[lucide--arrow-up-right]" />
        </TwButton>
    </div>
</template>
