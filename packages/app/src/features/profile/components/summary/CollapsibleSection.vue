<script setup lang="ts">
import { TwCard, TwCollapsible, TwIcon } from '@tweak/ui'

import { useProfileSection } from '../../composables/useProfileSection'
import type { ProfileSection } from '../../model'

const props = defineProps<{ section: ProfileSection; title: string; icon: string }>()

const { open, toggle } = useProfileSection(() => props.section)
</script>

<template>
    <TwCard flush>
        <!-- The title button stretches over the row; only buttons rise above it, so text and chevron toggle too. -->
        <div class="relative flex h-12.5 items-center gap-2.5 pr-3 pl-4 max-lg:h-13 max-lg:pr-3.5">
            <TwIcon :name="icon" class="text-16 text-fg-3" />
            <button
                type="button"
                :aria-expanded="open"
                class="flex min-w-0 cursor-pointer items-center gap-2.5 font-semibold text-14 text-fg-1 select-none after:absolute after:inset-0 focus-visible:outline-2 focus-visible:outline-accent"
                @click="toggle">
                {{ title }}
                <slot name="meta" />
            </button>
            <span class="flex-1" />
            <div class="pointer-events-none relative z-1 [&_button]:pointer-events-auto">
                <slot name="actions" />
            </div>
            <TwIcon
                name="icon-[lucide--chevron-down]"
                class="pointer-events-none text-16 text-fg-3 transition-transform duration-fast"
                :class="!open && '-rotate-90'" />
        </div>
        <TwCollapsible :open>
            <slot />
        </TwCollapsible>
    </TwCard>
</template>
