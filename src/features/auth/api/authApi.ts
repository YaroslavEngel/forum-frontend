import { baseApi } from '../../../shared/api/baseApi';
import type { User } from '../../../shared/types/user';

type AuthValues = {
  email: string;
  password: string;
};

export const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getMe: builder.query<User, void>({
      query: () => '/auth/me',
      providesTags: ['Me'],
    }),
    register: builder.mutation<User, AuthValues>({
      query: (body) => ({
        url: '/auth/register',
        method: 'POST',
        body,
      }),
    }),
    login: builder.mutation<User, AuthValues>({
      query: (body) => ({
        url: '/auth/login',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Me'],
    }),
  }),
});

export const { useGetMeQuery, useRegisterMutation, useLoginMutation } = authApi;