<script setup lang="ts">
import type { ServiceCredentials } from '@so/core'
import { TwButton, TwFormField, TwIcon, TwInput, TwModal } from '@tweak/ui'
import { reactive } from 'vue'
import { useI18n } from 'vue-i18n'

import { ServicePicker } from '#features/linked-services'
import { useServiceEditor } from '../../composables/credentials/useServiceEditor'

const props = defineProps<{ accountId: string; linked: readonly ServiceCredentials[]; editing: string | null }>()
const open = defineModel<boolean>('open', { default: false })

const { t } = useI18n()
const view = reactive(useServiceEditor(props, open))
</script>

<template>
    <TwModal
        v-model:open="open"
        :title="view.adding ? t('Add service') : t('Edit service')"
        :description="view.adding ? view.count : undefined"
        class="max-w-108!">
        <form id="service-editor" class="flex flex-col gap-4" @submit.prevent="view.save">
            <TwFormField :label="t('Service')">
                <ServicePicker v-model="view.service" :taken="view.taken" />
            </TwFormField>
            <TwFormField :label="t('Fields')">
                <div class="flex flex-wrap gap-1.5">
                    <TwButton
                        v-for="chip in view.chips"
                        :key="chip.kind"
                        :icon="chip.icon"
                        round
                        size="sm"
                        :variant="chip.on ? 'soft' : 'outline'"
                        :aria-pressed="chip.on"
                        @click="view.toggle(chip.kind)">
                        {{ chip.label }}
                    </TwButton>
                </div>
            </TwFormField>
            <div v-if="view.inputs.length > 0" class="flex flex-col gap-2">
                <TwFormField v-for="input in view.inputs" :key="input.kind" :error="input.error">
                    <TwInput
                        v-model="view.values[input.kind]"
                        :type="input.type"
                        reveal
                        :aria-label="input.label"
                        :placeholder="t(input.placeholder)">
                        <template #leading>
                            <span class="flex items-center gap-2">
                                <TwIcon :name="input.icon" />
                                <span class="w-21 text-12.5">{{ input.label }}</span>
                            </span>
                        </template>
                    </TwInput>
                </TwFormField>
            </div>
        </form>
        <template #actions>
            <TwButton variant="outline" :label="t('Cancel')" @click="open = false" />
            <TwButton
                type="submit"
                form="service-editor"
                tone="accent"
                :disabled="!view.canSave"
                :loading="view.saving"
                :label="view.adding ? t('Add service') : t('Save')" />
        </template>
    </TwModal>
</template>
