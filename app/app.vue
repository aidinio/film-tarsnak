<script setup lang="ts">
import { AppPlayerButton } from '#components';

</script>

<template>
  <div class="flex flex-col gap-4 items-center w-full">
    <AppNavbar />
    <main class="flex flex-col gap-4 container w-full">
      <AppBackButton />
      <div class="flex items-center justify-between">
        <div class="flex gap-2 items-center">
          <AppPlayerQualityIndicator />
          <AppPlayerTitle />
        </div>
        <div class="flex gap-2 items-center">
          <AppPlayerEpisode />
          <AppPlayerQualityDropdown />
          <AppPlayerUserRating />
          <AppPlayerPlatformRating logoSrc="/imdb.png" />
          <AppPlayerButton>
            <IconBookmark />
          </AppPlayerButton>
          <AppPlayerButton>
            <IconShare />
          </AppPlayerButton>
        </div>
      </div>
    </main>
  </div>
</template>