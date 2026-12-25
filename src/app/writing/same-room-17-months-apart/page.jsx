import BlogLayout from '@/components/Blog/BlogLayout';
import { getPost } from '@/utils/getPost';

export default async function SameRoomPost() {
  const { frontmatter, content } = await getPost('same-room-17-months-apart');

  return (
    <BlogLayout 
      title={frontmatter.title}
      date={frontmatter.date}
      readingTime={frontmatter.readingTime}
    >
      {content}
    </BlogLayout>
  );
} 