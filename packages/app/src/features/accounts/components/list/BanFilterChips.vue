<script setup lang="ts">
import { TwButton, tip } from '@tweak/ui'

import { useAccountsFilters } from '../../composables/list/useAccountsFilters'

const { chips, cycleBan } = useAccountsFilters()
</script>

<template>
    <TwButton
        v-for="chip in chips"
        :key="chip.kind"
        v-bind="tip(chip.title)"
        :icon="chip.icon"
        round
        size="sm"
        :variant="chip.variant"
        :tone="chip.color"
        class="shrink-0"
        @click="cycleBan(chip.kind)">
        {{ chip.label }}
    </TwButton>
</template>
