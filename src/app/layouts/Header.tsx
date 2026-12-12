import { Link } from 'react-router-dom';
import { useGetMeQuery } from '../../features/auth/api/authApi';

interface ForumHeaderProps {
  title: string;
  description: string;
}

function Header({ title, description }: ForumHeaderProps) {
  const { data: me } = useGetMeQuery();

  return (
    <header className="forum-header">
      <div className="forum-header__inner">
        <h1 className="forum-header__title">{title}</h1>
        <p className="forum-header__description">{description}</p>
        <nav>
          <Link to="/">Пости</Link>{' '}
          {me ? (
            <Link to="/profile">Профіль</Link>
          ) : (
            <>
              <Link to="/login">Вхід</Link>{' '}
              <Link to="/register">Реєстрація</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Header;