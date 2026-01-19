<template>
    <div>
        <DefaultView>
            <template #title>
                <h1>My Documents</h1>
            </template>
            <template #description>
                <span>Zarządzaj swoimi dokumentami</span>
            </template>
            <template #body>
                <EmptyView description="Nie masz żadnych dokumentów" />
            </template>
        </DefaultView>
    </div>
</template>

<script setup>
import DefaultView from '../DefaultView.vue'
import EmptyView from '@/components/account/EmptyView.vue'
</script>