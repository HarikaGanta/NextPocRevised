import { fetchPosts} from "@/lib/api";
import { Post } from "@/types/Post";

export default async function SSRPage() {
  const data: Post[] = await fetchPosts(); 

  return (
    <div>
      <h1 className="text-2xl font-bold">SSR Page</h1>
      <ul className="mt-4 space-y-2">
        {data.slice(0, 5).map((post) => (
          <li key={post.id} className="border-b py-2">
            <strong>{post.title}</strong>: {post.body}
          </li>
        ))}
      </ul>
    </div>
  );
}
