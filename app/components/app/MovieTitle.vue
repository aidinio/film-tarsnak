<script setup lang="ts">
import useGlobalStore from '~/stores/global';
// import Skeleton from "primevue/skeleton";

const globalStore = useGlobalStore()

</script>

<template>
    <div v-if="globalStore.state.isLoading" class="flex items-center w-full gap-2">
        <div class="flex w-full gap-2 items-center">
            <USkeleton class="size-18 bg-white" />
            <div class="flex flex-col w-full gap-2">
                <USkeleton class="w-[30%] h-[20px] bg-white" />
                <USkeleton class="w-[15%] h-[20px] bg-white" />
            </div>
        </div>
        <USkeleton class="w-[15%] h-[40px] bg-white" />
        <USkeleton class="w-[25%] h-[40px] bg-white" />
        <USkeleton class="w-[30%] h-[40px] bg-white" />
    </div>
    <div v-else class="flex items-center justify-between">
        <div class="flex gap-2 items-center">
            <AppPlayerQualityIndicator />
            <AppPlayerTitle />
        </div>
        <div class="flex gap-2 items-center">
            <AppPlayerEpisode />
            <AppPlayerQualityDropdown />
            <AppPlayerUserRating />
            <AppPlayerPlatformRating :fullScore="'10'" :score="String(globalStore.state.data?.imdb)"  logoSrc="/imdb.png" />
            <AppPlayerButton>
                <IconBookmark />
            </AppPlayerButton>
            <AppPlayerButton>
                <IconShare />
            </AppPlayerButton>
        </div>
    </div>
</template>