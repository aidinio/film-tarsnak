<script setup lang="ts">
import { useQuery } from "@tanstack/vue-query"
import type { APIResponse } from "./types/api";
import useGlobalStore from "./stores/global";

// API must be in env
// I used it as a constant because it's a test project
const API = "https://ylnk.site/test/?action=info&id=2501";

const {data, isLoading, isSuccess, isError} = useQuery<APIResponse>({
  queryKey: ["data"],
  queryFn: () => $fetch(API),
})

const globalStore = useGlobalStore()
globalStore.setState({data, isLoading, isSuccess, isError})
</script>

<template v-if="true">
  <div class="flex flex-col gap-4 items-center w-full">
    {{ globalStore.state.isLoading ? "Loading..." : globalStore.state.data }}
    <AppNavbar />
    <main class="flex flex-col gap-4 container w-full">
      <AppBackButton />
      <AppMovieTitle />
      <div class="flex gap-6">
        <div class="flex flex-col grow gap-2">
          <div class="w-full h-[500px] bg-gray-500 flex items-center justify-center gap-1">
            Play
            <IconPlay />
          </div>
          <div class="flex justify-between items-center">
            <AppPlayerSelector />
            <AppPlayerDebug />
          </div>
          <AppPlayerWarning />
        </div>
        <AppSidebar />
      </div>
    </main>
  </div>
</template>