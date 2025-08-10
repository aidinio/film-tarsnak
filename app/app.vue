<template>
  <div class="flex flex-col gap-4 items-center w-full">
    <AppNavbar />
    <main class="flex flex-col gap-4 container w-full">
      <AppBackButton />
      <AppMovieTitle />
      <div class="flex gap-6">
        <div class="flex-col grow"> <!-- Player and below --> 
          <div class="w-full h-[500px] bg-gray-500 flex items-center justify-center gap-1">
            Play <IconPlay />
          </div>
        </div>
        <AppSidebar />
      </div>
    </main>
  </div>
</template>