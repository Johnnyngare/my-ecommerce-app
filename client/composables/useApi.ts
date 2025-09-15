// client/composables/useApi.ts
import axios from "axios";
import { ref } from "vue";
import { useRuntimeConfig } from "nuxt/app";
import type { AxiosRequestConfig, AxiosResponse } from "axios";

// Get the API base URL from runtime config
const config = useRuntimeConfig();
const API_BASE_URL = config.public.apiBase as string;

// Create an Axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

/**
 * A composable for making API requests using Axios.
 * Includes basic loading and error state management.
 */
export function useApi<T = any>(url: string, options?: AxiosRequestConfig) {
  const data = ref<T | null>(null);
  const pending = ref(true);
  const error = ref<any>(null);

  const fetchData = async () => {
    pending.value = true;
    error.value = null;
    try {
      const response: AxiosResponse<T> = await api(url, options);
      data.value = response.data;
    } catch (err: any) {
      error.value = err;
      console.error(`API Error for ${url}:`, err);
    } finally {
      pending.value = false;
    }
  };

  // Fetch data immediately when composable is used
  // Use Nuxt's onMounted for client-side fetches or call manually for SSR
  // For this example, we'll let components trigger it.

  return { data, pending, error, fetchData };
}
