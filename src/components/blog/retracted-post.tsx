interface RetractedPostProps {
  title: string;
  replacements: { href: string; title: string }[];
}

/** Stands in for a post whose text has been withdrawn. The URL stays so inbound links don't 404. */
export function RetractedPost({ title, replacements }: RetractedPostProps) {
  return (
    <article className="bg-card max-[57.75rem]:-mx-4 px-4 py-8 sm:px-8 md:px-12 md:py-12">
      <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-[-0.035em] leading-[1.05] text-balance m-0 mb-8">
        This post is now retracted.
      </h1>
      <div className="prose">
        <p>It used to be "{title}".</p>
        {replacements.length > 0 && (
          <>
            <p>Read {replacements.length > 1 ? 'these' : 'this'} instead:</p>
            <ul>
              {replacements.map((post) => (
                <li key={post.href}>
                  <a href={post.href}>{post.title}</a>
                </li>
              ))}
            </ul>
          </>
        )}
        <p>
          <a href="/">Go back to home</a>
        </p>
      </div>
    </article>
  );
}
