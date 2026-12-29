<script setup lang="ts">
import { TwButton, TwModal } from '@tweak/ui'
import { useI18n } from 'vue-i18n'

import type { Account } from '#features/accounts'

import type { LockDialogState } from '../../composables/lock/useLockDialog'
import LockAccountForm from './LockAccountForm.vue'

defineProps<{ account: Account; dialog: LockDialogState }>()

const { t } = useI18n()
</script>

<template>
    <TwModal
        v-model:open="dialog.open"
        :title="t('Lock account')"
        class="max-w-130!">
        <LockAccountForm :account="account" :dialog="dialog" />
        <p class="mt-4 text-12 text-fg-3">{{ t('Re-locks when you leave the account') }}</p>
        <template #actions>
            <TwButton variant="outline" :label="t('Cancel')" @click="dialog.open = false" />
            <TwButton icon="icon-[lucide--lock-keyhole]" type="submit" form="lock-account" tone="accent" :disabled="!dialog.canLock" :loading="dialog.saving">
                {{ t('Lock account') }}
            </TwButton>
        </template>
    </TwModal>
</template>
