<script setup lang="ts">
import { TwButton, TwIcon, TwMenu } from '@tweak/ui'
import { useI18n } from 'vue-i18n'
import { useDesktopLayout } from '#core'

import { useAccountsFilters } from '../../composables/list/useAccountsFilters'

const { t } = useI18n()
const desktop = useDesktopLayout()
const { sortItems, sortLabel, descending } = useAccountsFilters()
</script>

<template>
    <TwMenu :items="sortItems" class="w-58">
        <TwButton v-if="desktop" round size="sm" variant="outline" class="shrink-0">
            {{ t('Sort:') }}
            <span class="font-medium text-fg-1">{{ sortLabel }}</span>
            <TwIcon v-if="descending !== undefined" :name="descending ? 'icon-[lucide--arrow-down]' : 'icon-[lucide--arrow-up]'" />
        </TwButton>
        <TwButton v-else :icon="
                    descending === false
                        ? 'icon-[lucide--arrow-up-narrow-wide]'
                        : 'icon-[lucide--arrow-down-wide-narrow]'
                " round size="sm" variant="soft" class="shrink-0 text-fg-1!">
            {{ sortLabel }}
        </TwButton>
    </TwMenu>
</template>
