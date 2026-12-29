<script setup lang="ts">
import { TwButton, TwCard, TwDot, TwEyebrow, TwIconTile } from '@tweak/ui'
import { useI18n } from 'vue-i18n'

import PageTopbar from '#components/PageTopbar.vue'

import { useAboutApp } from '../composables/useAboutApp'
import { useSettingsSections } from '../composables/useSettingsSections'
import { useSettingsSummary } from '../composables/useSettingsSummary'
import SettingsMobileRow from './SettingsMobileRow.vue'

const { t } = useI18n()
const { groups } = useSettingsSections()
const { summaryOf, vaultName, vaultLine, syncColor, lock } = useSettingsSummary()
const { version } = useAboutApp()
</script>

<template>
    <PageTopbar :title="t('Settings')" />
    <div class="flex flex-col gap-5 px-4 pb-5">
        <TwCard flush>
            <div class="flex items-center gap-3 py-3 pr-3 pl-3.5">
                <TwIconTile icon="icon-[lucide--vault]" tone="accent" />
                <div class="flex min-w-0 flex-1 flex-col gap-0.5">
                    <span class="font-semibold text-14.5 text-fg-1">{{ vaultName }}</span>
                    <span class="flex items-center gap-1.5 text-12 text-fg-3">
                        <TwDot v-if="syncColor" :tone="syncColor" />
                        {{ vaultLine }}
                    </span>
                </div>
                <TwButton
                    icon="icon-[lucide--lock]"
                    square
                    round
                    size="lg"
                    variant="soft"
                    :aria-label="t('Lock vault')"
                    @click="lock" />
            </div>
        </TwCard>
        <section v-for="group in groups" :key="group.key" class="flex flex-col gap-2">
            <TwEyebrow class="px-1">{{ group.title }}</TwEyebrow>
            <TwCard flush class="divide-y pl-3.5">
                <SettingsMobileRow
                    v-for="section in group.sections"
                    :key="section.key"
                    :title="section.title"
                    :icon="section.icon"
                    :value="summaryOf(section.key)"
                    :to="section.soon ? undefined : `/settings/${section.key}`" />
            </TwCard>
        </section>
        <p class="text-center font-mono text-12.5 text-fg-3">
            {{ t('Steam Organizer {version}', { version }) }}
        </p>
    </div>
</template>
