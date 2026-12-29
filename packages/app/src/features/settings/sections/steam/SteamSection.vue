<script setup lang="ts">
import { TwButton, TwEyebrow, TwFormField, TwFormRow, TwIcon, TwInput, TwSelect } from '@tweak/ui'
import { useI18n } from 'vue-i18n'
import CardFootnote from '#components/CardFootnote.vue'

import { useSteamSection } from './useSteamSection'

const { t } = useI18n()
const view = useSteamSection()
</script>

<template>
    <div>
        <TwFormField
            class="border-t py-u-3"
            :label="t('Steam Web API key')"
            :description="t('Needed for profiles, bans, games and prices. Stored inside the vault.')"
            :error="view.apiKey.error.value">
            <template #trailing>
                <TwButton
                    as="a"
                    variant="link"
                    tone="accent"
                    target="_blank"
                    rel="noopener noreferrer"
                    icon-end="icon-[lucide--arrow-up-right]"
                    :label="t('Get a key')"
                    :href="view.apiKeyUrl" />
            </template>
            <TwInput
                type="password"
                reveal
                spellcheck="false"
                class="[&>input]:font-mono!"
                :model-value="view.apiKey.value.value"
                @update:model-value="view.apiKey.set(String($event))">
                <template #leading><TwIcon name="icon-[lucide--key-square]" /></template>
                <template v-if="view.apiKey.works.value" #trailing>
                    <span class="flex items-center gap-1.5 px-2 font-ui text-12 text-success-ink">
                        <TwIcon name="icon-[lucide--circle-check]" class="text-13" />
                        {{ t('Works') }}
                    </span>
                </template>
            </TwInput>
        </TwFormField>

        <TwFormRow
            class="border-t"
            :label="t('Store currency')"
            :description="t('Game prices and library value, from the next refresh')">
            <div class="w-full sm:w-60">
                <TwSelect
                    size="sm"
                    icon="icon-[lucide--coins]"
                    :items="view.currencies.value"
                    :model-value="view.currency.value"
                    @update:model-value="view.setCurrency" />
            </div>
        </TwFormRow>

        <TwEyebrow class="pt-2.5 pb-2">{{ t('Site access') }}</TwEyebrow>
        <div class="divide-y border-t">
            <TwFormRow
                v-for="site in view.sites.value"
                :key="site.key"
                class="py-u-2!"
                inline
                :label="site.host"
                :description="site.description">
                <template #leading>
                    <TwIcon name="icon-[lucide--globe]" class="text-16 text-fg-3" />
                </template>
                <template #label>
                    <span class="font-medium font-mono text-13">{{ site.host }}</span>
                </template>
                <span v-if="site.allowed" class="flex items-center gap-1.5 pr-2.5 text-12.5 text-success-ink">
                    <TwIcon name="icon-[lucide--circle-check]" class="text-14" />
                    {{ t('Allowed') }}
                </span>
                <TwButton
                    v-else
                    size="sm"
                    tone="accent"
                    :label="t('Allow')"
                    @click="view.allowSite(site.key)" />
            </TwFormRow>
        </div>
        <CardFootnote v-if="view.showFirefoxNote.value" icon="icon-[simple-icons--firefoxbrowser]">
            {{ t('Firefox asks for each site separately. Without access, autofill and Steam data are off for that site.') }}
        </CardFootnote>
    </div>
</template>
