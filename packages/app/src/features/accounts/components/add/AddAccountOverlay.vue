<script setup lang="ts">
import { TwButton, TwModal } from '@tweak/ui'
import { reactive } from 'vue'
import { useI18n } from 'vue-i18n'
import EnterKey from '#components/EnterKey.vue'

import { useAddAccountForm } from '../../composables/add/useAddAccountForm'
import { useAddAccountOverlay } from '../../composables/add/useAddAccountOverlay'
import AddAccountForm from './AddAccountForm.vue'

const { t } = useI18n()
const overlay = useAddAccountOverlay()
const form = reactive(useAddAccountForm(overlay.open))
</script>

<template>
    <TwModal
        v-model:open="overlay.open.value"
        :title="t('Add account')"
        class="max-w-130!">
        <AddAccountForm :form="form" @submit="form.submit" />
        <p v-if="form.linksSteam" class="mt-4 text-12 text-fg-3">{{ t('Steam data is fetched before saving') }}</p>
        <template #actions>
            <TwButton variant="outline" :label="t('Cancel')" @click="overlay.open.value = false" />
            <TwButton type="submit" form="add-account" tone="accent" :loading="form.saving" :disabled="!form.canAdd">
                {{ t('Add account') }}
                <EnterKey class="touch:hidden! h-4! min-w-4! bg-accent-fg/15 px-1! text-accent-fg!" />
            </TwButton>
        </template>
    </TwModal>
</template>
