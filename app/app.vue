<template>
  <div class="flex flex-col gap-4 items-center w-full">
    <AppNavbar />
    <main class="flex flex-col gap-4 container w-full">
      <AppBackButton />
      <AppMovieTitle />
      <div class="flex gap-6">
        <div class="flex flex-col grow gap-2">
          <div class="w-full h-[500px] bg-gray-500 flex items-center justify-center gap-1">
            Play <IconPlay />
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