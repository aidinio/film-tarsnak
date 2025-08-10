import type { APIResponse } from "~/types/api";

// API must be in env
// I used it as a constant because it's a test project
// const API = "https://ylnk.site/test/?action=info&id=2501";

type TState = {state: {
  isError: boolean;
  isLoading: boolean;
  data: APIResponse | null;
  isSuccess: boolean;
}};

const useGlobalStore = defineStore("global", {
  state: () => ({ state: {} } as TState),
  actions: {
    // Fetching logic replaced with Tanstack Query (useQuery)
    // async fetchData() {
    //   this.state.loading = true;
    //   this.state.error = null;
    //   try {
    //     const response = await fetch(API);
    //     if (!response.ok) {
    //       this.state.error = "Failed to fetch";
    //     }
    //     const data = (await response.json()) as APIResponse;
    //     this.$state.data = data;
    //   } catch (e) {
    //     if (e instanceof Error) {
    //       console.error(e);
    //       this.state.error = e.message;
    //     } else {
    //       console.error("An unexpected error occurred:", e);
    //     }
    //   } finally {
    //     this.state.loading = false;
    //   }
    // },
    setState(state) {
      this.state = state;
    },
  },
});

export default useGlobalStore;
