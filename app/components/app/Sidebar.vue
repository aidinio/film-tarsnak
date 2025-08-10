<script setup lang="ts">
import useGlobalStore from '~/stores/global';
const globalStore = useGlobalStore()
</script>

<template>
    <div v-if="globalStore.state.isLoading" class="flex flex-col gap-2">
        <AppSideCardSkeleton />
        <AppSideCardSkeleton />
        <AppSideCardSkeleton />
        <AppSideCardSkeleton />
    </div>
    <div v-else class="flex flex-col gap-1">
        <AppSideCard 
            v-for="episode in globalStore.state.data?.episodes" :key="episode.number"
            :cover-src="episode.poster" :title="episode.title" season="1" :episode="String(episode.number)"
            :enabled="episode.number === 2" />
    </div>
</template>