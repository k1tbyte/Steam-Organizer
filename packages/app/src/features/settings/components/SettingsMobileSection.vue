<script setup lang="ts">
import { TwButton } from '@tweak/ui'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { RouterLink } from 'vue-router'

import PageTopbar from '#components/PageTopbar.vue'

import { useSettingsSections } from '../composables/useSettingsSections'
import type { SectionKey } from '../model'
import SettingsSectionBody from './SettingsSectionBody.vue'

const props = defineProps<{ section: SectionKey }>()
const { t } = useI18n()
const { find } = useSettingsSections()

const title = computed(() => find(props.section)?.title ?? '')
</script>

<template>
    <PageTopbar :title="title">
        <template #back>
            <TwButton
                icon="icon-[lucide--chevron-left]"
                :as="RouterLink"
                to="/settings"
                square
                round
                variant="soft"
                :aria-label="t('Back to Settings')" />
        </template>
    </PageTopbar>
    <div class="px-4 pb-5">
        <SettingsSectionBody :section="section" />
    </div>
</template>
