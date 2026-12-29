<script setup lang="ts">
import type { LockScope } from '@so/core'
import { TwButton, TwCallout, TwFormField, TwIcon, TwInput, TwRadioCard, TwRadioGroup, TwSwitch, tip } from '@tweak/ui'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { type Account, LevelAvatar } from '#features/accounts'
import type { LockDialogState } from '../../composables/lock/useLockDialog'

defineProps<{ account: Account; dialog: LockDialogState }>()

const { t } = useI18n()

const scopes = computed<{ value: LockScope; label: string; description: string }[]>(() => [
    {
        value: 'credentials',
        label: t('Credentials'),
        description: t('Login, password, phone, linked services and Steam Guard'),
    },
    {
        value: 'everything',
        label: t('Everything except nickname and avatar'),
        description: t('Level, IDs, stats, bans and the note are hidden too'),
    },
])
const noRecovery = computed(() =>
    t("Without recovery, a forgotten password means this account's secrets are gone for good."),
)
</script>

<template>
    <form id="lock-account" class="flex flex-col gap-4.5" @submit.prevent="dialog.lock">
        <div class="flex items-center gap-3 rounded bg-neutral-soft px-3 py-2.5">
            <LevelAvatar size="sm" :name="account.nickname" :hue="account.hue" :avatar="account.avatar" :level="account.level" :anonymous="account.anonymous" />
            <div class="flex min-w-0 flex-1 flex-col gap-px">
                <span class="truncate font-semibold text-14 text-fg-1">{{ account.nickname }}</span>
                <span class="text-12.5 text-fg-3">{{ t('Asked every time, even with the vault unlocked') }}</span>
            </div>
        </div>

        <div class="flex flex-col gap-1.5">
            <span class="font-medium text-12.5 text-fg-2">{{ t('Account password') }}</span>
            <TwInput
                v-model="dialog.password"
                :type="dialog.showPasswords ? 'text' : 'password'"
                :placeholder="t('PIN or passphrase')"
                :aria-label="t('Account password')">
                <template #leading><TwIcon name="icon-[lucide--key-round]" /></template>
                <template #trailing>
                    <TwButton
                        v-bind="tip(dialog.showPasswords ? t('Hide') : t('Show'))"
                        :icon="dialog.showPasswords ? 'icon-[lucide--eye-off]' : 'icon-[lucide--eye]'"
                        square
                        size="sm"
                        variant="ghost"
                        class="-mr-2.25 touch:-mr-1.75"
                        :aria-label="dialog.showPasswords ? t('Hide') : t('Show')"
                        @click="dialog.showPasswords = !dialog.showPasswords" />
                </template>
            </TwInput>
            <TwFormField :error="dialog.mismatch">
                <TwInput
                    v-model="dialog.repeat"
                    :type="dialog.showPasswords ? 'text' : 'password'"
                    :valid="dialog.matches"
                    :placeholder="t('Repeat it')"
                    :aria-label="t('Repeat it')">
                    <template #leading><TwIcon name="icon-[lucide--repeat-2]" /></template>
                </TwInput>
            </TwFormField>
            <p v-if="dialog.mismatch" class="flex items-center gap-1.25 text-12 text-danger-ink" role="alert">
                <TwIcon name="icon-[lucide--circle-alert]" class="text-13" />
                {{ t("Doesn't match") }}
            </p>
            <span class="text-12 text-fg-3">{{ t('Any length works, from a 4-digit PIN to a long passphrase.') }}</span>
        </div>

        <TwFormField :label="t('Hide behind it')">
            <TwRadioGroup v-model="dialog.scope">
                <TwRadioCard v-for="scope in scopes" :key="scope.value" v-bind="scope" />
            </TwRadioGroup>
        </TwFormField>

        <div class="flex flex-col gap-2">
            <TwSwitch
                v-model="dialog.recovery"
                :label="t('Recover with master password')"
                :description="t('If you forget this password, the master password opens the account')" />
            <TwCallout
                v-if="!dialog.recovery"
                tone="danger"
                role="alert"
                icon="icon-[lucide--circle-alert]"
                :description="noRecovery" />
        </div>
    </form>
</template>
