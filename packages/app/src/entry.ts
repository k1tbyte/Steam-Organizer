import { setWords } from '@tweak/ui'
import { createPinia } from 'pinia'
import { type Component, createApp, watch } from 'vue'

import {
    installPasskeys,
    installSessionArea,
    PLATFORM,
    type Platform,
    restoreAppearance,
    startMocks,
    useAppearancePref,
} from './core'
import { i18n } from './i18n'

/** What every entry shares: themed before the first paint, mocks, language, state, platform. */
export function createEntry(
    root: Component,
    platform: Platform,
    themed?: HTMLElement,
    props?: Record<string, unknown>,
) {
    startMocks(import.meta.env.DEV)
    installSessionArea(platform.session)
    installPasskeys(platform.passkeys)
    restoreAppearance(themed)
    // The locale follows the language pref; screens only set the pref.
    watch(
        useAppearancePref('language').state,
        (language) => {
            const { locale, t } = i18n.global
            locale.value = language
            setWords({
                close: t('Close'),
                cancel: t('Cancel'),
                loading: t('Loading'),
                reveal: t('Show password'),
            })
        },
        { immediate: true },
    )
    return createApp(root, props)
        .use(createPinia())
        .use(i18n)
        .provide(PLATFORM, platform)
}
