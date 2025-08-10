<script setup lang="ts">
interface IProps {
    score?: string;
    fullScore?: string;
    logoSrc?: string;
}
const props = withDefaults(defineProps<IProps>(), {
    score: "10",
    fullScore: "10",
    logoSrc: "/imdb.png"
})

</script>

<template>
    <div class="font-black text-2xl flex items-center gap-1">
        <div class="flex items-center">
            <span class="opacity-70 text-sm">
                {{ props.fullScore }}/
            </span>
            {{ props.score }}
        </div>
        <div class="size-7">
            <img :src="props.logoSrc" alt="" class="w-full" >
        </div>
    </div>
</template>