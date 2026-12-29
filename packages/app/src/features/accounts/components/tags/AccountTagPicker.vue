<script setup lang="ts">
import { TwIcon, TwPopover } from '@tweak/ui'
import { reactive, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import OptionRow from '#components/OptionRow.vue'

import { useTagPicker } from '../../composables/tags/useTagPicker'
import type { Account } from '../../model'
import TagSearchPanel from './TagSearchPanel.vue'

const props = defineProps<{
    account: Account | undefined
    /** What it hangs from; a sheet on phones. */
    anchor: HTMLElement | undefined
}>()
const open = defineModel<boolean>('open', { required: true })

const { t } = useI18n()
const picker = reactive(useTagPicker(() => props.account))
watch(open, (shown) => {
    if (shown) picker.search.reset()
})
</script>

<template>
    <TwPopover
        v-model:open="open"
        :anchor="anchor"
        sheet
        flush
        align="start"
        :aria-label="t('Edit tags')"
        class="w-68! max-h-96">
        <template #content>
            <TagSearchPanel :search="picker.search" @submit="picker.submit" @create="picker.create">
                <OptionRow v-for="row in picker.rows" :key="row.id" :aria-pressed="row.on" @click="picker.toggle(row.id)">
                    <span class="tag-dot size-2 rounded-full" :style="{ '--hue': row.hue }" />
                    <span class="min-w-0 flex-1 truncate">{{ row.label }}</span>
                    <TwIcon v-if="row.on" name="icon-[lucide--check]" class="text-14 text-accent-ink" />
                </OptionRow>
            </TagSearchPanel>
        </template>
    </TwPopover>
</template>
