<template>
    <div>
        <DefaultView>
            <template #title>
                <h1>Puste karty SIM</h1>
            </template>
            <template #description>
                <span>Zarządzaj swoimi pustymi kartami SIM</span>
            </template>
            <template #body>
                <EmptyView description="Nie masz żadnych pustych kart SIM" />
            </template>
        </DefaultView>
    </div>
</template>

<script setup>
import DefaultView from '../DefaultView.vue'
import EmptyView from '@/components/account/EmptyView.vue'
</script>