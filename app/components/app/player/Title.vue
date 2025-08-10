<script setup lang="ts">
import useGlobalStore from '~/stores/global';
const globalStore = useGlobalStore()
</script>

<template>
    <div class="flex flex-col">
        <h1 class="uppercase font-black text-3xl">{{ globalStore.state.data?.title_fa }}</h1>
        <p>{{globalStore.state.data?.title_en}}</p>
    </div>
</template>