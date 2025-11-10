"use client";

import { useEffect, useState } from "react";
import { fetchPosts } from "@/lib/api";
import {Post} from '@/types/Post'

export default function CSRPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPosts()
      .then((data) => setPosts(data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading...</p>;

  return (
    <div>
      <h1 className="text-2xl font-bold">CSR Page</h1>
      <ul className="mt-4 space-y-2">
        {posts.slice(0, 5).map((post) => (
          <li key={post.id} className="border-b py-2">
            <strong>{post.title}</strong>: {post.body}
          </li>
        ))}
      </ul>
    </div>
  );
}
