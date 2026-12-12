import { Link } from 'react-router-dom';
import { useGetMeQuery } from '../../features/auth/api/authApi';

export function ProfilePage() {
  const { data: me, isLoading } = useGetMeQuery();

  if (isLoading) return null;

  if (!me) {
    return (
      <p className="status">
        Ви не авторизовані. <Link to="/login">Увійти</Link>
      </p>
    );
  }

  return (
    <p className="auth-user">
      Ви увійшли як <strong>{me.email}</strong>
    </p>
  );
}