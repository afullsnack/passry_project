import {
  QueryClient,
  createQueryClientOptions,
} from '@tanstack/react-query'

export function getContext() {
  const queryClient = new QueryClient()

  return {
    queryClient,
    getOptions: () =>
      createQueryClientOptions({
        queryClient,
      }),
  }
}
