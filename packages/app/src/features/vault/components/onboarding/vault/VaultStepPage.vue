<script setup lang="ts">
import { TwButton, TwCallout, TwCover, TwFormField, TwIcon, TwInput, TwRadioGroup } from '@tweak/ui'
import { useI18n } from 'vue-i18n'

import { useOnboardingFrame } from '../../../composables/onboarding/useOnboardingFrame'
import { useVaultStep } from '../../../composables/onboarding/useVaultStep'
import { MAX_VAULT_NAME_LENGTH } from '../../../model'
import OnboardingStep from '../OnboardingStep.vue'
import StorageChoice from './StorageChoice.vue'

const { t } = useI18n()
const { desktop, fieldSize } = useOnboardingFrame()
const {
    draft,
    options,
    account,
    signedIn,
    connecting,
    folderPath,
    ready,
    signIn,
    changeAccount,
    toggleFolder,
    next,
} = useVaultStep()
</script>

<template>
    <OnboardingStep
        :title="t('Name your vault')"
        :description="
            desktop
                ? t('You can keep several vaults and pick one when unlocking.')
                : t('Pick one of several when unlocking.')
        "
        back="/welcome">
        <TwFormField :label="desktop ? t('Vault name') : undefined">
            <TwInput
                v-model="draft.name"
                :size="fieldSize"
                :maxlength="MAX_VAULT_NAME_LENGTH"
                :aria-label="t('Vault name')"
                :placeholder="t('Main vault')">
                <template #leading><TwIcon name="icon-[lucide--vault]" /></template>
            </TwInput>
        </TwFormField>

        <TwFormField :label="t('Where to keep it')">
            <TwRadioGroup v-model="draft.location">
                <StorageChoice v-for="option in options" :key="option.value" :option />
            </TwRadioGroup>
        </TwFormField>

        <template v-if="draft.location === 'drive'">
            <TwButton
                v-if="!signedIn"
                icon="icon-[simple-icons--google]"
                block
                variant="soft"
                size="lg"
                class="main-button"
                :loading="connecting"
                @click="signIn">
                {{ t('Sign in with Google') }}
            </TwButton>
            <div v-else class="flex h-13 items-center gap-3 rounded bg-neutral-soft py-0 pr-1.5 pl-2.5">
                <TwCover round size="sm" :name="account?.name ?? ''" />
                <span class="flex min-w-0 flex-1 flex-col gap-px">
                    <span class="truncate font-medium text-13.5 text-fg-1">{{ account?.email }}</span>
                    <span class="text-12 text-fg-3">
                        {{ t("The vault file goes to the app's Drive folder") }}
                    </span>
                </span>
                <TwButton variant="ghost" size="sm" @click="changeAccount">{{ t('Change') }}</TwButton>
            </div>
        </template>

        <template v-else-if="draft.location === 'folder'">
            <TwButton
                v-if="!draft.folderChosen"
                icon="icon-[lucide--folder-search]"
                block
                variant="soft"
                size="lg"
                class="main-button"
                @click="toggleFolder">
                {{ t('Choose folder…') }}
            </TwButton>
            <div v-else class="flex h-13 items-center gap-3 rounded bg-neutral-soft py-0 pr-1.5 pl-3">
                <TwIcon name="icon-[simple-icons--obsidian]" class="text-17 text-fg-2" aria-hidden="true" />
                <span class="flex min-w-0 flex-1 flex-col gap-px">
                    <span class="truncate font-medium font-mono text-13 text-fg-1">{{ folderPath }}</span>
                    <span class="text-12 text-fg-3">
                        {{ t('Sync it with Obsidian Sync, git or Syncthing') }}
                    </span>
                </span>
                <TwButton variant="ghost" size="sm" @click="toggleFolder">{{ t('Change') }}</TwButton>
            </div>
        </template>

        <TwCallout v-else icon="icon-[lucide--info]">
            {{
                desktop
                    ? t('Only this browser has it. If the browser data is cleared, the vault is gone. You can move it to Google Drive later.')
                    : t('Only this browser has it. Clearing browser data deletes the vault.')
            }}
        </TwCallout>

        <template #cta>
            <TwButton block tone="accent" size="lg" class="main-button" :disabled="!ready" @click="next">
                {{ t('Continue') }}
            </TwButton>
        </template>
    </OnboardingStep>
</template>
