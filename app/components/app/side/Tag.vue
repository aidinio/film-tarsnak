<script setup lang="ts">
import type { ITag } from '~/types/tag';

interface IProps extends ITag {}
const props = defineProps<IProps>();
</script>

<template>
    <div
        :class="['p-1 flex rounded-sm items-center gap-1 h-full', {
            'bg-app-orange': props.bg === 'orange', 'bg-app-blue': props.bg === 'blue', 'bg-app-green': props.bg === 'green'
        }]">
        <div class="size-5">
            <img :src="iconSrc" :alt="iconAlt" class="w-full h-full">
        </div>
        <span v-if="props.text !== ''" class="text-sm">
            {{ text }}
        </span>
    </div>
</template>