<script setup lang="ts">
import { TwButton, TwCallout, TwFormField, TwIcon, TwInput, TwModal, tip } from '@tweak/ui'
import { reactive } from 'vue'
import { useI18n } from 'vue-i18n'
import SegmentedMeter from '#components/SegmentedMeter.vue'

import { useSteamPassword } from '../../composables/credentials/useSteamPassword'

const props = defineProps<{ accountId: string }>()
const open = defineModel<boolean>('open', { default: false })

const { t } = useI18n()
const view = reactive(useSteamPassword(() => props.accountId, open))
</script>

<template>
    <TwModal v-model:open="open" :title="t('Steam password')" class="max-w-108!">
        <form id="steam-password" class="flex flex-col gap-4" @submit.prevent="view.save">
            <div class="flex flex-col gap-2.5">
                <TwFormField :label="t('New password')">
                    <TwInput
                        v-model="view.password"
                        :type="view.shown ? 'text' : 'password'"
                        autocomplete="new-password"
                        class="[&>input]:font-mono!">
                        <template #leading><TwIcon name="icon-[lucide--key-round]" /></template>
                        <template #trailing>
                            <TwButton
                                v-bind="tip(view.shown ? t('Hide') : t('Show'), { label: true })"
                                :icon="view.shown ? 'icon-[lucide--eye-off]' : 'icon-[lucide--eye]'"
                                square
                                size="sm"
                                variant="ghost"
                                @click="view.shown = !view.shown" />
                            <TwButton v-bind="tip(t('Generate'), { label: true })" icon="icon-[lucide--dices]" square size="sm" variant="ghost" class="-mr-2.25 touch:-mr-1.75" @click="view.generate" />
                        </template>
                    </TwInput>
                </TwFormField>
                <SegmentedMeter :value="view.strength.level" :tone="view.strength.tone" :label="view.strength.label" />
            </div>
            <TwCallout
                icon="icon-[lucide--info]"
                :description="t('This updates the copy in the vault. Change it on Steam first, then save here.')" />
        </form>
        <template #actions>
            <TwButton
                as="a"
                href="https://store.steampowered.com/account/"
                target="_blank"
                rel="noopener"
                variant="ghost"
                class="mr-auto text-accent-ink!">
                {{ t('Open Steam') }}
                <TwIcon name="icon-[lucide--arrow-up-right]" />
            </TwButton>
            <TwButton variant="outline" :label="t('Cancel')" @click="open = false" />
            <TwButton
                type="submit"
                form="steam-password"
                tone="accent"
                :disabled="!view.canSave"
                :loading="view.saving"
                :label="t('Save')" />
        </template>
    </TwModal>
</template>
