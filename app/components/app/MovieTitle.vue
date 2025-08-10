<template>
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
</template>