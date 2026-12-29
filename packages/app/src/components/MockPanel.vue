<script setup lang="ts">
import { TwButton, TwFormField, TwPopover, TwSelect } from '@tweak/ui'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

import { type MockMode, useMockControls } from '#core'

const { t } = useI18n()
const { enabled, mode, mocks, pickOf, pick } = useMockControls()

const modes = computed<{ value: MockMode; label: string }[]>(() => [
    { value: 'live', label: t('Live data') },
    { value: 'fill', label: t('Fill gaps with mocks') },
    { value: 'mock', label: t('Mocks everywhere') },
])
const modeLabel = computed(
    () => modes.value.find((option) => option.value === mode.value)?.label,
)
</script>

<!-- Design-first scaffolding: goes away with core/mock. -->
<template>
    <TwPopover
        v-if="enabled && mocks.length > 0"
        sheet
        side="top"
        align="end"
        :aria-label="t('Mock data')"
        class="w-80! max-h-144">
        <!-- Rides above the phone dock, like toasts. -->
        <TwButton
            icon="icon-[lucide--flask-conical]"
            size="sm"
            round
            variant="soft"
            tone="accent"
            class="fixed right-3 bottom-3 mb-(--toast-offset-bottom) layer-float">
            {{ modeLabel }}
        </TwButton>

        <template #content>
            <div class="flex flex-col gap-3">
                <TwFormField :label="t('Mode')">
                    <TwSelect v-model="mode" :items="modes" size="sm" />
                </TwFormField>
                <TwFormField v-for="mock in mocks" :key="mock.key" :label="mock.label">
                    <TwSelect
                        :items="Object.keys(mock.variants)"
                        :model-value="pickOf(mock)"
                        size="sm"
                        @update:model-value="pick(mock.key, $event)" />
                </TwFormField>
            </div>
        </template>
    </TwPopover>
</template>
