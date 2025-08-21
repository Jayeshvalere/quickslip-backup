interface AuthState {
  token: string;
  refreshToken: string;
  user: any;
}

type RootState = {
  auth: AuthState;
};

export type { AuthState, RootState };
