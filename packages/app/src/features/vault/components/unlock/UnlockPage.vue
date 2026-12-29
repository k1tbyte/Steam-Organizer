<script setup lang="ts">
import { TwAsyncView, TwConfirm, TwEmpty, TwSegmented } from '@tweak/ui'
import { useI18n } from 'vue-i18n'
import AppLogo from '#components/AppLogo.vue'
import { useDesktopLayout } from '#core'

import { useUnlock } from '../../composables/useUnlock'
import BrandFrame from '../BrandFrame.vue'
import ResetVaultDialog from '../reset/ResetVaultDialog.vue'
import UnlockHello from './UnlockHello.vue'
import UnlockOpening from './UnlockOpening.vue'
import UnlockPassword from './UnlockPassword.vue'
import UnlockPin from './UnlockPin.vue'
import VaultPicker from './VaultPicker.vue'

const { t } = useI18n()
const desktop = useDesktopLayout()
const {
    status,
    vault,
    vaultRows,
    vaultIcon,
    pickerOpen,
    pickVault,
    methods,
    method,
    view,
    hasBio,
    failedAttempts,
    pin,
    password,
    waitingForHello,
    startHello,
    switchToPassword,
    switchToPin,
    addVault,
    removeFromDevice,
    removal,
    resetOpen,
} = useUnlock()
</script>

<template>
    <BrandFrame>
        <TwAsyncView :status class="min-h-0 flex-1 justify-center">
            <div
                :class="
                    desktop
                        ? 'flex w-100 max-w-full flex-col gap-4'
                        : 'flex min-h-0 flex-1 flex-col'
                ">
                <div v-if="desktop" class="flex flex-col items-center gap-3.5 pb-1.5 text-center">
                    <span class="tw-panel grid size-16 place-items-center rounded">
                        <AppLogo class="size-8.5" />
                    </span>
                    <h2 class="font-title text-26 text-fg-1 leading-[1.15]">{{ t('Welcome back') }}</h2>
                </div>

                <div :class="!desktop && 'flex shrink-0 justify-center px-5 pt-4'">
                    <VaultPicker
                        v-model:open="pickerOpen"
                        :rows="vaultRows"
                        :current="vault"
                        :current-icon="vaultIcon"
                        @pick="pickVault"
                        @add="addVault"
                        @remove="removeFromDevice" />
                </div>

                <TwSegmented
                    v-if="desktop && methods.length > 1"
                    v-model="method"
                    size="lg"
                    :items="methods"
                    class="w-full" />

                <UnlockHello
                    v-if="view === 'bio'"
                    :waiting="waitingForHello"
                    @start="startHello"
                    @use-password="switchToPassword" />
                <UnlockPin
                    v-else-if="view === 'pin'"
                    :pin="pin.pin"
                    :message="pin.pinError"
                    :attempts="failedAttempts"
                    :has-bio="hasBio"
                    :waiting="waitingForHello"
                    @input="pin.onPinInput"
                    @digit="pin.pressDigit"
                    @delete="pin.pressDelete"
                    @bio="startHello"
                    @use-password="switchToPassword" />
                <UnlockPassword
                    v-else-if="view === 'pw'"
                    v-model="password.password"
                    :message="password.passwordError"
                    :attempts="failedAttempts"
                    :pin-locked="pin.pinLocked"
                    :can-use-pin="pin.canUsePin"
                    :busy="password.checkingPassword"
                    :can-check-copy="password.canCheckCopy"
                    :signing-in="password.signingIn"
                    @submit="password.submitPassword"
                    @check-copy="password.checkCopy"
                    @use-pin="switchToPin"
                    @reset="resetOpen = true" />
                <UnlockOpening v-else :vault-name="vault?.name ?? ''" />
            </div>

            <template #empty>
                <TwEmpty
                    icon="icon-[lucide--vault]"
                    :title="t('No vault on this device')"
                    :description="t('Create or restore a vault to get started.')" />
            </template>
        </TwAsyncView>
        <ResetVaultDialog v-model:open="resetOpen" :vault />
        <TwConfirm
            v-model:open="removal.open"
            :title="removal.title"
            :description="t('Its accounts are deleted from this browser. Backups in Google Drive and exported files stay, and can bring it back.')"
            :confirm-label="t('Remove')"
            tone="danger"
            :error="removal.error"
            :pending="removal.pending"
            @confirm="removal.confirm" />
    </BrandFrame>
</template>
