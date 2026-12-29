<script setup lang="ts">
import { TwButton, TwFormField, TwIcon, TwInput, tip } from '@tweak/ui'
import { onMounted, useTemplateRef } from 'vue'
import { useI18n } from 'vue-i18n'

defineProps<{ name: string; message: string }>()
defineEmits<{ submit: []; cancel: [] }>()

const password = defineModel<string>({ required: true })
const { t } = useI18n()
const input = useTemplateRef('input')
onMounted(() => input.value?.focus())
</script>

<template>
    <form
        class="flex shrink-0 flex-col gap-2 border-t border-stroke-1 bg-bar p-2.5"
        @submit.prevent="$emit('submit')"
        @keydown.esc.stop="$emit('cancel')">
        <div class="flex items-center gap-2 pl-0.5">
            <TwIcon name="icon-[lucide--lock]" class="text-14 text-fg-3" />
            <span class="min-w-0 flex-1 truncate font-semibold text-13 text-fg-1">
                {{ t('{name} is locked', { name }) }}
            </span>
            <TwButton v-bind="tip(t('Cancel'))" icon="icon-[lucide--x]" square size="sm" variant="ghost" :aria-label="t('Cancel')" @click="$emit('cancel')" />
        </div>
        <TwFormField :error="message">
            <TwInput
                ref="input"
                v-model="password"
                type="password"
                size="sm"
                :aria-label="t('Account password')"
                :placeholder="t('Account password')">
                <template #leading><TwIcon name="icon-[lucide--key-round]" /></template>
                <template #trailing>
                    <TwButton type="submit" size="sm" tone="accent" class="touch-row -mr-3.25 h-field-sm! rounded-l-none">{{ t('Unlock') }}</TwButton>
                </template>
            </TwInput>
        </TwFormField>
    </form>
</template>
