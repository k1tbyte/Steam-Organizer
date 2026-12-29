import type { AsyncStatus } from '@tweak/ui'
import { storeToRefs } from 'pinia'
import { computed, watch } from 'vue'
import { useDesktopLayout } from '#core'

import {
    filterAccounts,
    searchFieldIn,
    sortAccounts,
    withLiveTags,
} from '../../services/filters'
import { useAccountsViewStore } from '../../stores/accountsView'
import { useEditMode } from '../edit/useEditMode'
import { useFieldPlacement } from '../fields/useFieldPlacement'
import { useVaultTags } from '../tags/useVaultTags'
import { useVaultAccounts } from '../useVaultAccounts'

/** The accounts screen's data: the vault's accounts as the view filters and sorts them, pinned apart from the rest. */
export function useAccountsList() {
    const desktop = useDesktopLayout()
    const store = useAccountsViewStore()
    const { view } = storeToRefs(store)
    const { accounts, loading, presetQuery, togglePin } = useVaultAccounts()
    const { tags } = useVaultTags()
    const { placement } = useFieldPlacement()
    const edit = useEditMode()
    // Edit mode moves accounts in the vault order: the search and filters apply, the sort waits.
    const visible = computed(() => {
        const shown = filterAccounts(accounts.value, {
            ...withLiveTags(view.value, tags.value),
            field: searchFieldIn(view.value.field, placement.value),
        })
        if (edit.open.value) return shown
        const { sort, direction } = view.value
        return sortAccounts(shown, sort, direction)
    })

    watch(
        presetQuery,
        (query) => {
            if (query !== undefined) store.setQuery(query)
        },
        { immediate: true },
    )

    const vaultEmpty = computed(() => accounts.value.length === 0)
    const names = computed(
        () => new Map(accounts.value.map(({ id, nickname }) => [id, nickname])),
    )

    return {
        vaultEmpty,
        pinned: computed(() => visible.value.filter((a) => a.pinned)),
        rest: computed(() => visible.value.filter((a) => !a.pinned)),
        // Phones show what is left; desktop also shows what the vault holds.
        count: computed(() => {
            if (loading.value) return ''
            const shown = visible.value.length
            return desktop.value && !vaultEmpty.value
                ? `${shown}/${accounts.value.length}`
                : String(shown)
        }),
        status: computed<AsyncStatus>(() => {
            if (loading.value) return 'loading'
            return visible.value.length === 0 ? 'empty' : 'ready'
        }),
        togglePin,
        editing: computed(() => edit.open.value),
        /** The name an account shows by; the bell resolves its entries through it, so its log holds ids only. */
        nameOf: (id: string) => names.value.get(id) ?? null,
    }
}
