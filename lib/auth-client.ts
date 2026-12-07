import { usernameClient } from 'better-auth/client/plugins';
import { createAuthClient } from 'better-auth/react';
import { notifyUnauthorized } from '@/lib/client/unauthorized';

export const authClient = createAuthClient({
  plugins: [usernameClient()],
  fetchOptions: {
    onError({ response, error }) {
      if (response.status === 401) {
        notifyUnauthorized(error.code);
      }
    },
  },
});
