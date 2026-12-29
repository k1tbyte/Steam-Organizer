<script setup lang="ts">
import { TwIcon, TwInput, TwPopover } from '@tweak/ui'
import { reactive } from 'vue'
import { useI18n } from 'vue-i18n'
import EnterKey from '#components/EnterKey.vue'
import OptionRow from '#components/OptionRow.vue'

import { useServicePicker } from '../composables/useServicePicker'
import ServiceIcon from './ServiceIcon.vue'

const props = defineProps<{ taken: readonly string[] }>()
const picked = defineModel<string | null>({ required: true })

const { t } = useI18n()
const search = reactive(useServicePicker(picked, () => props.taken))
</script>

<!-- A field that opens a search over the registry; a name no service holds creates one. -->
<template>
    <TwPopover v-model:open="search.open" sheet flush align="start" :aria-label="t('Service')" class="w-80! max-h-88">
        <button
            type="button"
            class="tw-field flex h-field-md w-full cursor-pointer items-center gap-2.5 rounded px-3 text-left text-14"
            :class="search.current ? 'text-fg-1' : 'text-fg-3'">
            <ServiceIcon v-if="search.current" :service="search.current" class="text-16" />
            <span class="min-w-0 flex-1 truncate">{{ search.current?.name ?? t('Pick a service') }}</span>
            <TwIcon name="icon-[lucide--chevrons-up-down]" class="text-14 text-fg-3" />
        </button>
        <template #content>
            <div class="flex h-10 items-center border-b border-stroke-1 px-3">
                <TwInput
                    v-model="search.query"
                    bare
                    data-autofocus
                    :placeholder="t('Find or add a service')"
                    :aria-label="t('Find or add a service')"
                    @submit="search.submit">
                    <template #leading><TwIcon name="icon-[lucide--search]" class="text-14" /></template>
                </TwInput>
            </div>
            <div v-if="search.found.length > 0" class="flex flex-col gap-px p-1.5">
                <OptionRow v-for="service in search.found" :key="service.id" :aria-pressed="service.id === picked" @click="search.pick(service.id)">
                    <ServiceIcon :service="service" class="text-15 text-fg-2" />
                    <span class="min-w-0 flex-1 truncate">{{ service.name }}</span>
                    <TwIcon v-if="service.id === picked" name="icon-[lucide--check]" class="text-14 text-accent-ink" />
                </OptionRow>
            </div>
            <div v-if="search.fresh" class="border-t border-stroke-1 p-1.5">
                <OptionRow class="w-full gap-2!" @click="search.create">
                    <TwIcon name="icon-[lucide--plus]" class="text-14 text-accent-ink" />
                    <span class="min-w-0 flex-1 truncate">{{ t('Add “{name}”', { name: search.fresh }) }}</span>
                    <EnterKey />
                </OptionRow>
            </div>
        </template>
    </TwPopover>
</template>
