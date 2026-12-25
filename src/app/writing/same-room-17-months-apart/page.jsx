import BlogLayout from '@/components/Blog/BlogLayout';
import { getPost } from '@/utils/getPost';

const title = 'It’s Fun to Build Again';
const description = 'My first portfolio helps recruiters. This one traps them.';
const url = 'https://www.annanguyen.design/writing/same-room-17-months-apart';
const image = 'https://www.annanguyen.design/images/og-escape-room.jpg';

export const metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    url,
    siteName: 'Hanh Nguyen Portfolio',
    images: [{ url: image, width: 1200, height: 630, alt: 'The escape room, with a green computer glowing on the desk' }],
    locale: 'en_US',
    type: 'article',
  },
  twitter: { card: 'summary_large_image', title, description, images: [image] },
};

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