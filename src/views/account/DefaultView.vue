<template>
    <UCard class="py-4 px-6" :ui="{ header: 'p-0 sm:p-0', body: 'p-0 sm:p-0' }">
        <template #header>
            <div class="flex flex-row items-center justify-between">
                <div class="flex flex-col">
                    <h1 class="text-[24px] font-bold">
                        <slot name="title" />
                    </h1>
                    <span class="text-[14px] text-[#1F2937] font-normal">
                        <slot name="description" />
                    </span>
                </div>
                <slot name="actions" />
            </div>
        </template>
        <USeparator class="my-4" />
        <slot name="body" />
        <slot name="footer" />
    </UCard>
</template>

<script setup>
</script>