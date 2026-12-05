import ForumHeader from './components/ForumHeader';
import PostList from './components/ForumList';
import { RegisterForm } from './components/RegisterForm';
import { LoginForm } from './components/LoginForm';
import { useGetPostsQuery, useGetMeQuery } from './api/baseApi';
import './App.css';

function App() {
  const { data: posts, isLoading, isError } = useGetPostsQuery();
  const { data: me, isLoading: isMeLoading } = useGetMeQuery();

  let content;

  if (isLoading) {
    content = <p className="status">Завантаження постів...</p>;
  } else if (isError) {
    content = (
      <p className="status status--error">
        Не вдалося завантажити пости. Перевірте, чи запущено backend.
      </p>
    );
  } else if (!posts || posts.length === 0) {
    content = <p className="status">Постів поки немає.</p>;
  } else {
    content = <PostList posts={posts} />;
  }

  let auth;

  if (isMeLoading) {
    auth = null;
  } else if (me) {
    auth = (
      <p className="auth-user">
        Ви увійшли як <strong>{me.email}</strong>
      </p>
    );
  } else {
    auth = (
      <div className="auth">
        <RegisterForm />
        <LoginForm />
      </div>
    );
  }

  return (
    <div className="app">
      <ForumHeader
        title="Forum"
        description="Розумні думки Ярослава"
      />

      <main className="app__main">
        {auth}
        {content}
      </main>
    </div>
  );
}

export default App;