import { useForm } from 'react-hook-form';
import type { FetchBaseQueryError } from '@reduxjs/toolkit/query/react';
import { useLoginMutation } from '../api/authApi';


type LoginValues = {
  email: string;
  password: string;
};

export function LoginForm() {
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LoginValues>({ mode: 'onChange' });

  const [loginUser] = useLoginMutation();

  async function onSubmit(data: LoginValues) {
    try {
      await loginUser(data).unwrap();
      reset();
    } catch (err) {
      const error = err as FetchBaseQueryError;

      if (error.status === 401) {
        setError('root', { message: 'Неправильний email або пароль' });
      } else if (error.status === 422) {
        setError('root', { message: 'Перевірте правильність введених даних' });
      } else if (error.status === 'FETCH_ERROR') {
        setError('root', {
          message: 'Немає звʼязку із сервером. Перевірте мережу й спробуйте ще раз',
        });
      } else {
        setError('root', { message: 'Помилка сервера. Спробуйте пізніше' });
      }
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <h2>Login</h2>

      <input
        type="email"
        placeholder="email"
        {...register('email', {
          required: 'Введіть email',
          pattern: {
            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            message: 'Некоректний email',
          },
        })}
      />
      {errors.email && <p className="field-error">{errors.email.message}</p>}

      <input
        type="password"
        placeholder="password"
        {...register('password', { required: 'Введіть пароль' })}
      />
      {errors.password && <p className="field-error">{errors.password.message}</p>}

      {errors.root && <p className="field-error">{errors.root.message}</p>}

      <button type="submit" disabled={isSubmitting}>
        Submit
      </button>
    </form>
  );
}