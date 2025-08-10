<script setup lang="ts">
interface IProps {
    text: string;
    selected?: boolean;
}

const props = defineProps<IProps>();
</script>

<template>
    <div :class='["p-4 rounded-sm font-bold", {"bg-app-dark-brand-transparent": props.selected, "bg-app-black": !props.selected}]'>
        {{ text }}
    </div>
</template>