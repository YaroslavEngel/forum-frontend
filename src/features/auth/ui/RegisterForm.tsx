import { useForm } from 'react-hook-form';
import type { FetchBaseQueryError } from '@reduxjs/toolkit/query/react';
import { useRegisterMutation } from '../api/authApi';

type RegisterValues = {
  email: string;
  password: string;
};

export function RegisterForm() {
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<RegisterValues>({ mode: 'onChange' });

  const [registerUser] = useRegisterMutation();

  async function onSubmit(data: RegisterValues) {
    try {
      await registerUser(data).unwrap();
      reset();
      alert('Користувача створено');
    } catch (err) {
      const error = err as FetchBaseQueryError;

      if (error.status === 409) {
        setError('email', { message: 'Цей email уже зайнятий' });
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
      <h2>Registration</h2>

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
        {...register('password', {
          required: 'Введіть пароль',
          minLength: {
            value: 6,
            message: 'Пароль має містити щонайменше 6 символів',
          },
        })}
      />
      {errors.password && <p className="field-error">{errors.password.message}</p>}

      {errors.root && <p className="field-error">{errors.root.message}</p>}

      <button type="submit" disabled={isSubmitting}>
        Submit
      </button>
    </form>
  );
}