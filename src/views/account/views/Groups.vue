<template>
    <div>
        <DefaultView>
            <template #title>
                <h1>Grupy</h1>
            </template>
            <template #description>
                <span>Zarządzaj swoimi grupami</span>
            </template>
            <template #body>
                <EmptyView description="Nie masz żadnych grup" />
            </template>
        </DefaultView>
    </div>
</template>

<script setup>
import DefaultView from '../DefaultView.vue'
import EmptyView from '@/components/account/EmptyView.vue'
</script>