import { useGetPostsQuery } from '../../features/posts/api/postsApi';
import PostList from '../../features/posts/ui/ForumList';

export function PostPage() {
  const { data: posts, isLoading, isError } = useGetPostsQuery();

  if (isLoading) {
    return <p className="status">Завантаження постів...</p>;
  }

  if (isError) {
    return (
      <p className="status status--error">
        Не вдалося завантажити пости. Перевірте, чи запущено backend.
      </p>
    );
  }

  if (!posts || posts.length === 0) {
    return <p className="status">Постів поки немає.</p>;
  }

  return <PostList posts={posts} />;
}