<script setup lang="ts">
import { TwButton, TwIcon, TwPopover, TwScrollArea, tip } from '@tweak/ui'
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useDesktopLayout } from '#core'

import { useCardFields } from '../../composables/useCardFields'
import CardFieldRows from './CardFieldRows.vue'

const { t } = useI18n()
const desktop = useDesktopLayout()
const { reset, cardHeight } = useCardFields()
const open = ref(false)
</script>

<template>
    <TwPopover
        v-model:open="open"
        sheet
        flush
        align="end"
        :aria-label="t('Card fields')"
        class="w-85! max-h-164">
        <TwButton
            v-if="desktop"
            v-bind="tip(t('Choose what cards show'), { disabled: open })"
            icon="icon-[lucide--panels-top-left]"
            size="sm"
            variant="ghost"
            :class="open ? 'bg-selected! text-fg-1!' : 'text-fg-2!'">
            {{ t('Card fields') }}
        </TwButton>
        <TwButton v-else icon="icon-[lucide--panels-top-left]" round size="sm" variant="outline" class="shrink-0" :aria-label="t('Card fields')">
            {{ t('Card') }}
        </TwButton>

        <template #content="{ close }">
            <div class="flex items-center gap-2 pt-1 pr-3 pb-2 pl-5 lg:pt-3.5 lg:pr-3.5 lg:pb-2.5 lg:pl-4">
                <span class="flex-1 font-semibold text-15.5 text-fg-1 lg:text-14">{{ t('Card fields') }}</span>
                <TwButton variant="ghost" :size="desktop ? 'sm' : 'md'" class="text-fg-3!" @click="reset">
                    {{ t('Reset') }}
                </TwButton>
                <TwButton v-if="!desktop" tone="accent" :label="t('Done')" @click="close" />
            </div>
            <TwScrollArea v-if="desktop" class="max-h-140">
                <CardFieldRows />
            </TwScrollArea>
            <div v-else class="max-h-[calc(76dvh-8.5rem)] overflow-y-auto">
                <CardFieldRows />
            </div>
            <div
                v-if="desktop"
                class="flex items-center gap-2 border-stroke-1 border-t px-4 py-2.5 text-12 text-fg-3">
                <TwIcon name="icon-[lucide--ruler]" />
                {{ t('Card height') }}
                <span class="flex-1" />
                <span class="font-mono text-fg-2">{{ cardHeight }}</span>
            </div>
        </template>
    </TwPopover>
</template>
