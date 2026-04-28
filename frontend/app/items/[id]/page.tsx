'use client';

// 커스터마이즈: 상세 정보 렌더링을 도메인에 맞게 확장하세요.
import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { api, Item } from '@/lib/api';
import { Button } from '@/components/ui/button';
import { isLoggedIn } from '@/lib/auth';

export default function ItemDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [item, setItem] = useState<Item | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.items.get(id)
      .then(setItem)
      .catch(() => router.push('/'))
      .finally(() => setLoading(false));
  }, [id, router]);

  async function handleDelete() {
    if (!confirm('삭제할까요?')) return;
    await api.items.delete(id);
    router.push('/');
  }

  if (loading) return <p className="text-muted-foreground">불러오는 중...</p>;
  if (!item) return null;

  return (
    <article className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold">{item.title}</h1>
        <p className="text-sm text-muted-foreground mt-1">by {item.author_name}</p>
      </div>
      <p className="text-muted-foreground">{item.description}</p>

      {isLoggedIn() && (
        <div className="flex gap-2 pt-4 border-t">
          <Button variant="destructive" size="sm" onClick={handleDelete}>삭제</Button>
        </div>
      )}
    </article>
  );
}
