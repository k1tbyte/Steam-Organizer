<script setup lang="ts">
import { TwBadge, TwButton, TwEyebrow, TwIcon, TwScrollArea } from '@tweak/ui'
import { useI18n } from 'vue-i18n'
import AppLogo from '#components/AppLogo.vue'

import { useAboutApp } from '../composables/useAboutApp'
import type { SectionKey, SettingsGroup } from '../model'

defineProps<{ groups: SettingsGroup[]; current: SectionKey }>()
defineEmits<{ select: [section: SectionKey] }>()

const { t } = useI18n()
const { version, updateLabel, apply } = useAboutApp()
</script>

<template>
    <nav :aria-label="t('Settings')" class="flex min-h-0 flex-col border-r border-stroke-1 bg-bar px-2.5 pt-4.5 pb-3">
        <div class="flex items-center gap-2.5 px-2 pb-2">
            <AppLogo class="size-5.5" />
            <span class="font-semibold text-15 tracking-title text-fg-1">{{ t('Settings') }}</span>
        </div>
        <TwScrollArea class="min-h-0 flex-1">
            <div class="relative flex flex-col gap-0.5">
                <span class="pill absolute rounded bg-selected" aria-hidden="true" />
                <template v-for="group in groups" :key="group.key">
                    <TwEyebrow class="px-2.5 pt-3 pb-0.5">{{ group.title }}</TwEyebrow>
                    <button
                        v-for="section in group.sections"
                        :key="section.key"
                        type="button"
                        :disabled="section.soon"
                        :aria-current="section.key === current ? 'page' : undefined"
                        class="group relative flex h-9 shrink-0 items-center gap-2.5 rounded px-2.5 text-left -outline-offset-2 font-medium text-13.5 text-fg-2 not-aria-[current]:hover:not-disabled:bg-hover hover:not-disabled:text-fg-1 disabled:cursor-not-allowed disabled:text-fg-4 aria-[current]:font-semibold aria-[current]:text-fg-1"
                        @click="$emit('select', section.key)">
                        <TwIcon :name="section.icon" class="shrink-0 text-16 group-aria-[current]:text-accent-ink" />
                        <span class="min-w-0 flex-1 truncate">{{ section.title }}</span>
                        <TwBadge v-if="section.soon" :label="t('Soon')" />
                    </button>
                </template>
            </div>
        </TwScrollArea>
        <div class="flex items-center gap-2 px-2.5 py-2 font-mono text-12 text-fg-3">
            {{ t('v{version}', { version }) }}
            <span class="flex-1" />
            <TwButton v-if="updateLabel" variant="link" tone="accent" class="font-ui text-12!" @click="apply">
                {{ updateLabel }}
            </TwButton>
        </div>
    </nav>
</template>

<style scoped>
/* One pill, laid over the current section: it slides when another takes the anchor. */
[aria-current] {
    anchor-name: --settings-section;
}
.pill {
    position-anchor: --settings-section;
    inset: anchor(inside);
    transition: inset var(--dur-base) var(--ease-out);
}
@supports not (anchor-name: --a) {
    .pill {
        display: none;
    }
    [aria-current] {
        background: var(--selected);
    }
}
</style>
