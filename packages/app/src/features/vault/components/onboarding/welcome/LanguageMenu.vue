<script setup lang="ts">
import { TwButton, TwMenu } from '@tweak/ui'

import { useLanguageMenu } from '../../../composables/onboarding/useLanguageMenu'

const { items, current } = useLanguageMenu()
</script>

<template>
    <TwMenu :items align="end">
        <TwButton variant="ghost" size="sm" class="text-fg-3!">
            {{ current }}
        </TwButton>
    </TwMenu>
</template>
