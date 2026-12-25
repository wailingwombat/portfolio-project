import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import React from 'react';
import Image from 'next/image';
import CompareSlider from '@/components/Blog/CompareSlider';

// Memoized, or changing the text size or theme would rebuild the post and restart its videos
export const MarkdownContent = React.memo(function MarkdownContent({ children }) {
  // Load the first 3 images early. Reading them from the text, rather than
  // counting during render, gives the same answer on the server and in the browser.
  const priorityImages = [...String(children).matchAll(/!\[[^\]]*\]\(([^)\s]+)/g)]
    .slice(0, 3)
    .map((match) => match[1]);

  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        // Customize heading styles
        h1: ({ node, ...props }) => (
          <h1 className="text-4xl font-bold mb-8" {...props} />
        ),
        h2: ({ node, ...props }) => (
          <h2 className="text-2xl font-semibold mt-8 mb-4" {...props} />
        ),
        // Customize paragraph styles
        p: ({ node, children, ...props }) => {
          // Check if the paragraph only contains an image
          const hasOnlyImage = node?.children?.length === 1 && 
            node.children[0].type === 'element' && 
            node.children[0].tagName === 'img';
          
          if (hasOnlyImage) {
            // Create a figure element for the image
            const imgNode = node.children[0];
            const { src, alt, title } = imgNode.properties;

            // Two special kinds of picture:
            //   ![Caption](clip.mp4)
            //   ![Caption](after.webp "before.webp | Before label | After label")
            const [before, beforeLabel, afterLabel] = (title || '').split('|').map((part) => part.trim());
            const isVideo = src.endsWith('.mp4');
            if (isVideo || afterLabel) {
              return (
                <figure className="my-8">
                  {isVideo ? (
                    <video src={src} controls muted loop playsInline preload="metadata" className="w-full rounded-lg bg-black" aria-label={alt} />
                  ) : (
                    <CompareSlider before={before} after={src} beforeLabel={beforeLabel} afterLabel={afterLabel} alt={alt} />
                  )}
                  <figcaption className="text-center text-sm text-gray-500 mt-2">{alt}</figcaption>
                </figure>
              );
            }

            const isFirstImage = priorityImages.includes(imgNode.properties.src);
            
            return (
              <figure className="my-8">
                <div className="w-full mb-2 overflow-hidden rounded-lg">
                  <Image
                    src={imgNode.properties.src}
                    alt={imgNode.properties.alt}
                    width={1600}
                    height={900}
                    className="object-cover rounded-lg w-full h-auto"
                    priority={isFirstImage}
                  />
                </div>
                {imgNode.properties.alt && (
                  <figcaption className="text-center text-sm text-gray-500 mt-2">
                    {imgNode.properties.alt}
                  </figcaption>
                )}
              </figure>
            );
          }
          
          return <p className="mb-4 leading-relaxed" {...props}>{children}</p>;
        },
        // Customize list styles
        ul: ({ node, children, ...props }) => (
          <ul className="list-disc pl-8 space-y-2 mb-4 marker:text-gray-600 dark:marker:text-gray-400" {...props}>
            {children}
          </ul>
        ),
        ol: ({ node, children, ...props }) => (
          <ol className="list-decimal pl-8 space-y-2 mb-4 marker:text-gray-600 dark:marker:text-gray-400" {...props}>
            {children}
          </ol>
        ),
        li: ({ node, children, ...props }) => {
          // Filter out newline characters and ensure we have valid children
          const validChildren = React.Children.toArray(children).filter(
            child => typeof child === 'string' ? child.trim() !== '' : true
          );
          
          return (
            <li className="mb-2 pl-2" {...props}>
              {validChildren}
            </li>
          );
        },
        // Customize tables
        table: ({ node, ...props }) => (
          <div className="my-8 overflow-x-auto">
            <table className="w-full text-left text-base" {...props} />
          </div>
        ),
        th: ({ node, ...props }) => (
          <th className="py-2 pr-4 font-semibold border-b border-gray-400" {...props} />
        ),
        td: ({ node, ...props }) => (
          <td className="py-2 pr-4 border-b border-gray-400/30" {...props} />
        ),
        // Customize links
        a: ({ node, ...props }) => (
          // The escape room gets its own tab, so the post is still there afterwards
          <a className="underline" {...(props.href === '/escape-room' && { target: '_blank', rel: 'noopener noreferrer' })} {...props} />
        ),
        // Customize code blocks
        code: ({ node, inline, className, children, ...props }) => {
          const match = /language-(\w+)/.exec(className || '');
          return !inline && match ? (
            <SyntaxHighlighter
              style={vscDarkPlus}
              language={match[1]}
              PreTag="div"
              className="rounded-lg my-4"
              {...props}
            >
              {String(children).replace(/\n$/, '')}
            </SyntaxHighlighter>
          ) : (
            <code className="bg-gray-100 dark:bg-gray-800 rounded px-1" {...props}>
              {children}
            </code>
          );
        },
        // Customize image with caption
        img: ({ node, alt, src, ...props }) => {
          const isFirstImage = priorityImages.includes(src);
          
          return (
            <figure className="my-8">
              <div className="w-full mb-2 overflow-hidden rounded-lg">
                    <Image
                      src={src}
                      alt={alt}
                      width={1600}
                      height={900}
                      className="object-cover rounded-lg"
                      priority={isFirstImage}
                      {...props}
                />
              </div>
              {alt && (
                <figcaption className="text-center text-sm text-gray-500 mt-2">
                  {alt}
                </figcaption>
              )}
            </figure>
          );
        },
      }}
    >
      {children}
    </ReactMarkdown>
  );
});
