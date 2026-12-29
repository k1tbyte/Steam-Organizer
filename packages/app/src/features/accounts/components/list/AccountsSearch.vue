<script setup lang="ts">
import { TwButton, TwIcon, TwInput, TwKbd, TwMenu, tip } from '@tweak/ui'
import { onKeyStroke } from '@vueuse/core'
import { useTemplateRef } from 'vue'
import { useI18n } from 'vue-i18n'

import { useDesktopLayout, usePageActive } from '#core'

import { useAccountsFilters } from '../../composables/list/useAccountsFilters'

const { t } = useI18n()
const desktop = useDesktopLayout()
const { query, setQuery, searchField, fieldItems } = useAccountsFilters()

const input = useTemplateRef('input')
// Stays mounted while Accounts is hidden: the shortcut belongs to the current page only.
const active = usePageActive()
onKeyStroke('k', (event) => {
    if (!active.value || (!event.metaKey && !event.ctrlKey)) return
    event.preventDefault()
    input.value?.focus()
})
</script>

<template>
    <TwInput
        ref="input"
        :model-value="query"
        :placeholder="desktop ? t('Search accounts…') : t('Search…')"
        @update:model-value="setQuery(String($event))">
        <template #leading>
            <TwIcon name="icon-[lucide--search]" />
        </template>
        <template #trailing>
            <TwMenu :items="fieldItems" align="end">
                <TwButton v-bind="tip(t('Search in'))" :size="desktop ? 'xs' : 'sm'" variant="soft" class="max-lg:-mr-1.75">
                    <template v-if="desktop">{{ t('in') }}</template>
                    <span class="font-medium text-fg-1">{{ searchField }}</span>
                    <TwIcon name="icon-[lucide--chevron-down]" />
                </TwButton>
            </TwMenu>
            <TwKbd v-if="desktop" label="⌘K" class="ml-2" />
        </template>
    </TwInput>
</template>
