<script setup lang="ts">
import { TwButton, TwCard, TwDot, TwFormField, TwIcon, TwIconTile, TwInput } from '@tweak/ui'
import { useI18n } from 'vue-i18n'

import { useSteamAccess } from '../../composables/onboarding/useSteamAccess'
import OnboardingStep from './OnboardingStep.vue'

const { t } = useI18n()
const { granted, apiKey, keyError, creating, grant, finish } = useSteamAccess()
</script>

<template>
    <OnboardingStep
        :title="t('Connect to Steam')"
        :description="t('Needed for profiles, bans, games and prices. Both can be changed later in Settings.')">
        <TwCard>
            <div class="flex items-start gap-3">
                <TwIconTile icon="icon-[lucide--globe-lock]" size="sm" />
                <div class="flex flex-1 flex-col gap-0.75">
                    <span class="font-semibold text-14.5 text-fg-1">{{ t('Access to Steam sites') }}</span>
                    <span class="text-13 text-fg-3 leading-[1.45]">
                        {{ t('Lets the extension read Steam data and fill sign-in forms on steampowered.com and steamcommunity.com.') }}
                    </span>
                </div>
            </div>
            <div class="flex items-center gap-2.5 pl-11">
                <template v-if="!granted">
                    <span class="flex items-center gap-1.5 text-12.5 text-warning-ink">
                        <TwDot tone="warning" />
                        {{ t('Not granted') }}
                    </span>
                    <span class="flex-1" />
                    <TwButton tone="accent" @click="grant">{{ t('Grant access') }}</TwButton>
                </template>
                <span v-else class="flex items-center gap-1.5 text-12.5 text-success-ink">
                    <TwIcon name="icon-[lucide--check]" class="text-14" aria-hidden="true" />
                    {{ t('Granted') }}
                </span>
            </div>
        </TwCard>

        <TwCard>
            <div class="flex items-start gap-3">
                <TwIconTile icon="icon-[lucide--key-square]" size="sm" />
                <div class="flex flex-1 flex-col gap-0.75">
                    <span class="flex items-baseline gap-1.5 font-semibold text-14.5 text-fg-1">
                        {{ t('Steam Web API key') }}
                        <span class="font-normal text-12.5 text-fg-3">{{ t('Optional') }}</span>
                    </span>
                    <span class="text-13 text-fg-3 leading-[1.45]">
                        {{ t('Stored inside the encrypted vault.') }}
                        <TwButton
                            as="a"
                            variant="link"
                            tone="accent"
                            href="https://steamcommunity.com/dev/apikey"
                            target="_blank"
                            rel="noopener">
                            {{ t('Get a key on Steam') }}
                        </TwButton>
                    </span>
                </div>
            </div>
            <TwFormField class="pl-11" :error="keyError">
                <TwInput
                    v-model="apiKey"
                    class="[&>input]:font-mono!"
                    :aria-label="t('Steam Web API key')"
                    :placeholder="t('32 characters, A–F and 0–9')" />
            </TwFormField>
        </TwCard>

        <template #cta>
            <div class="flex gap-2">
                <TwButton variant="ghost" size="lg" class="main-button" :disabled="creating" @click="finish(false)">{{ t('Skip for now') }}</TwButton>
                <TwButton tone="accent" class="main-button flex-1" size="lg" :loading="creating" @click="finish(true)">
                    {{ t('Open accounts') }}
                </TwButton>
            </div>
        </template>
    </OnboardingStep>
</template>
