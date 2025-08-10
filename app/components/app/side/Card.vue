<script setup lang="ts">
import type { ITag } from '~/types/tag';

interface IProps {
    coverSrc: string;
    title: string;
    season: string;
    episode: string;
    tags?: ITag[];
    enabled?: boolean;
}

const tagsData: ITag[] = [
    {
        text: "",
        bg: "orange",
        iconSrc: "/fire.svg",
        iconAlt: "fire icon"
    },
    {
        text: "زیرنویس",
        bg: "blue",
        iconSrc: "/cc.svg",
        iconAlt: "subtitle icon"
    },
    {
        text: "دوبله",
        bg: "green",
        iconSrc: "/microphone.svg",
        iconAlt: "microphone icon"
    },
]

const props = defineProps<IProps>();
</script>

<template>
    <div :class="['flex gap-1 items-center', {'opacity-60': !props.enabled}]">
        <div class="w-[80px]">
            <img :src="props.coverSrc" class="w-full h-full rounded-sm" alt="">
        </div>
        <div class="flex flex-col gap-1">
            <h3 class="uppercase font-black">{{ title }}</h3>
            <span>
                فصل {{ season }} - قسمت {{ episode }}
            </span>
            <div class="flex gap-1">
                <AppSideTag v-for="tag in tagsData" :key="tag.text" :="tag" />
            </div>
        </div>
    </div>
</template>