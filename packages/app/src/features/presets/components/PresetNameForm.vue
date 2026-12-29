<script setup lang="ts">
import { TwButton, TwFormField, TwIcon, TwInput } from '@tweak/ui'
import { onMounted, useTemplateRef } from 'vue'
import { useI18n } from 'vue-i18n'

import type { Look, Picture } from '#core'

import { MAX_PRESET_NAME } from '../model'
import PresetPreview from './PresetPreview.vue'

/** A preset's name beside its preview: Save keeps the current look, Rename names a preset. */
defineProps<{
    look: Look
    image: Picture | null
    caption?: string
    submitLabel: string
    nameError: string | undefined
    canSubmit: boolean
    note?: string
}>()
const emit = defineEmits<{ submit: []; cancel: [] }>()
const draft = defineModel<string>({ required: true })

const { t } = useI18n()
const input = useTemplateRef('input')
onMounted(() => input.value?.focus())
</script>

<template>
    <div class="flex flex-col gap-3">
        <div class="flex items-start gap-3.5">
            <div class="flex w-28 shrink-0 flex-col gap-1.5">
                <PresetPreview :look :image />
                <span v-if="caption" class="text-11.5 text-fg-3">{{ caption }}</span>
            </div>
            <TwFormField :label="t('Preset name')" :error="nameError" :description="note" class="min-w-0 flex-1">
                <TwInput
                    ref="input"
                    v-model="draft"
                    :maxlength="MAX_PRESET_NAME"
                    :placeholder="t('Name this look')"
                    @submit="emit('submit')"
                    @keydown.esc.prevent.stop="emit('cancel')">
                    <template #leading>
                        <TwIcon name="icon-[lucide--tag]" />
                    </template>
                </TwInput>
            </TwFormField>
        </div>
        <div class="flex justify-end gap-2 max-lg:grid max-lg:grid-cols-2">
            <TwButton variant="ghost" :label="t('Cancel')" @click="emit('cancel')" />
            <TwButton tone="accent" variant="solid" :label="submitLabel" :disabled="!canSubmit" @click="emit('submit')" />
        </div>
    </div>
</template>
