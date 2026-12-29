<script setup lang="ts">
import { TwBadge, TwCallout, TwFormField, TwIcon, TwInput } from '@tweak/ui'
import { useI18n } from 'vue-i18n'
import { useDesktopLayout } from '#core'

import type { AddAccountFormState } from '../../composables/add/useAddAccountForm'
import MaFileField from './MaFileField.vue'
import SteamLookupResult from './SteamLookupResult.vue'

defineProps<{ form: AddAccountFormState }>()
defineEmits<{ submit: [] }>()

const { t } = useI18n()
const desktop = useDesktopLayout()
</script>

<!-- Footer buttons outside the form submit it through `form="add-account"`. Web leads with the name: it has no Steam profile. -->
<template>
    <form id="add-account" class="flex flex-col gap-4.5 lg:gap-4" @submit.prevent="$emit('submit')">
        <TwFormField :label="t('Login')" :error="form.loginError">
            <TwInput v-model="form.login" :size="desktop ? 'md' : 'lg'" :placeholder="t('Steam account name')">
                <template #leading><TwIcon name="icon-[lucide--user-round]" /></template>
            </TwInput>
        </TwFormField>
        <TwFormField :label="t('Password')" :error="form.passwordError">
            <TwInput
                v-model="form.password"
                type="password"
                reveal
                :size="desktop ? 'md' : 'lg'"
                :placeholder="t('At least 6 characters')">
                <template #leading><TwIcon name="icon-[lucide--key-round]" /></template>
            </TwInput>
        </TwFormField>
        <div v-if="form.linksSteam" class="flex flex-col gap-1.5">
            <TwFormField :label="t('Steam profile')" :error="form.steamIdMessage">
                <template v-if="form.steamIdHint" #trailing>{{ form.steamIdHint }}</template>
                <TwInput
                    v-model="form.steamId"
                    class="[&>input]:font-mono!"
                    :size="desktop ? 'md' : 'lg'"
                    :placeholder="t('ID, SteamID64, profile URL or vanity name')">
                    <template #leading><TwIcon name="icon-[lucide--link-2]" /></template>
                    <template v-if="form.formatLabel" #trailing>
                        <TwBadge :label="form.formatLabel" tone="accent" />
                    </template>
                </TwInput>
            </TwFormField>
            <SteamLookupResult
                :loading="form.showLookingUp"
                :profile="form.profile"
                :problem="form.problem"
                @retry="form.retryLookup"
                @open-settings="form.openSteamSettings" />
        </div>
        <TwCallout
            v-else
            icon="icon-[simple-icons--steam]"
            :title="t('Steam profile is added in the extension or desktop app')"
            :description="t('The web version can\'t reach Steam, so accounts added here have no Steam profile.')" />
        <TwFormField
            :label="t('Name')"
            :error="form.aliasError"
            :class="!form.linksSteam && 'order-first'">
            <template v-if="form.aliasHint" #trailing>{{ form.aliasHint }}</template>
            <TwInput v-model="form.alias" :size="desktop ? 'md' : 'lg'" :placeholder="t('How this account shows in the list')">
                <template #leading><TwIcon name="icon-[lucide--tag]" /></template>
            </TwInput>
        </TwFormField>
        <TwFormField :label="t('Steam Guard')">
            <template #trailing>{{ t('Optional') }}</template>
            <MaFileField :pick="form.maFile" :login="form.login" @attach="form.attachMaFile" @remove="form.removeMaFile" />
        </TwFormField>
    </form>
</template>
