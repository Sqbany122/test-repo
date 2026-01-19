<template>
    <div>
        <DefaultView>
            <template #title>
                <h1>Moje sprawy</h1>
            </template>
            <template #description>
                <span>Zarządzaj swoimi sprawami</span>
            </template>
            <template #body>
                <EmptyView description="Nie masz żadnych spraw" />
            </template>
        </DefaultView>
    </div>
</template>

<script setup>
import DefaultView from '../DefaultView.vue'
import EmptyView from '@/components/account/EmptyView.vue'
</script>