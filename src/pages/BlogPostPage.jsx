import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import blogData from "../data/blog.json";

const BlogPostPage = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [imageError, setImageError] = useState(false);
  const [relatedPosts, setRelatedPosts] = useState([]);

  useEffect(() => {
    // Find the post by slug
    const foundPost = blogData.posts.find(
      (p) => p.slug === slug && p.published
    );

    if (!foundPost) {
      navigate("/blog");
      return;
    }

    setPost(foundPost);

    // Find related posts (same category, excluding current post)
    const related = blogData.posts
      .filter(
        (p) =>
          p.published &&
          p.id !== foundPost.id &&
          p.category === foundPost.category
      )
      .slice(0, 3);
    setRelatedPosts(related);
  }, [slug, navigate]);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  if (!post) {
    return (
      <div className="min-h-screen pt-16 bg-light-bg-primary dark:bg-dark-bg-primary transition-colors duration-300">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-600 mx-auto"></div>
            <p className="mt-4 text-light-text-secondary dark:text-dark-text-secondary">
              Loading...
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-16 bg-light-bg-primary dark:bg-dark-bg-primary transition-colors duration-300">
      {/* Back to Blog Link */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link
          to="/blog"
          className="inline-flex items-center text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 transition-colors"
        >
          <svg
            className="mr-2 w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          Back to Blog
        </Link>
      </div>

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        {/* Article Header */}
        <header className="mb-12">
          {/* Category Badge */}
          <div className="mb-4">
            <span className="px-3 py-1 bg-primary-600 text-white text-sm font-medium rounded-full">
              {post.category}
            </span>
            {post.featured && (
              <span className="ml-2 px-3 py-1 bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200 text-sm font-medium rounded-full">
                Featured
              </span>
            )}
          </div>

          {/* Title */}
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-light-text-primary dark:text-dark-text-primary mb-6 leading-tight">
            {post.title}
          </h1>

          {/* Meta Information */}
          <div className="flex flex-wrap items-center text-light-text-secondary dark:text-dark-text-secondary text-sm mb-8">
            <span>By {post.author}</span>
            <span className="mx-2">•</span>
            <span>{formatDate(post.publishDate)}</span>
            <span className="mx-2">•</span>
            <span>{post.readTime}</span>
            {post.lastModified !== post.publishDate && (
              <>
                <span className="mx-2">•</span>
                <span>Updated {formatDate(post.lastModified)}</span>
              </>
            )}
          </div>

          {/* Featured Image */}
          <div className="relative h-64 md:h-96 bg-gray-200 dark:bg-gray-700 rounded-lg overflow-hidden mb-8">
            {!imageError ? (
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-full object-cover"
                onError={() => setImageError(true)}
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary-100 to-primary-200 dark:from-primary-900 dark:to-primary-800">
                <div className="text-center">
                  <svg
                    className="w-16 h-16 mx-auto text-primary-600 dark:text-primary-400 mb-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"
                    />
                  </svg>
                  <p className="text-primary-700 dark:text-primary-300">
                    Blog Image
                  </p>
                </div>
              </div>
            )}
          </div>
        </header>

        {/* Article Content */}
        <div className="prose prose-lg dark:prose-invert max-w-none mb-12">
          {/* Excerpt */}
          <div className="text-xl text-light-text-secondary dark:text-dark-text-secondary mb-8 p-6 bg-gray-50 dark:bg-gray-800 rounded-lg border-l-4 border-primary-600">
            {post.excerpt}
          </div>

          {/* Content */}
          <div className="text-light-text-primary dark:text-dark-text-primary leading-relaxed">
            {post.content.split("\n").map((paragraph, index) => {
              if (paragraph.startsWith("# ")) {
                return (
                  <h2
                    key={index}
                    className="text-2xl font-bold mt-8 mb-4 text-light-text-primary dark:text-dark-text-primary"
                  >
                    {paragraph.replace("# ", "")}
                  </h2>
                );
              } else if (paragraph.startsWith("## ")) {
                return (
                  <h3
                    key={index}
                    className="text-xl font-semibold mt-6 mb-3 text-light-text-primary dark:text-dark-text-primary"
                  >
                    {paragraph.replace("## ", "")}
                  </h3>
                );
              } else if (paragraph.trim() === "") {
                return <br key={index} />;
              } else {
                return (
                  <p key={index} className="mb-4">
                    {paragraph}
                  </p>
                );
              }
            })}
          </div>

          {/* External Link */}
          {post.url && (
            <div className="mt-8 p-4 bg-primary-50 dark:bg-primary-900/20 rounded-lg border border-primary-200 dark:border-primary-800">
              <p className="text-sm text-primary-700 dark:text-primary-300 mb-2">
                Originally published at:
              </p>
              <a
                href={post.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 underline"
              >
                {post.url}
              </a>
            </div>
          )}
        </div>

        {/* Tags */}
        <div className="mb-12">
          <h3 className="text-lg font-semibold text-light-text-primary dark:text-dark-text-primary mb-4">
            Tags
          </h3>
          <div className="flex flex-wrap gap-2">
            {post.tags.map((tag, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-gray-100 dark:bg-gray-800 text-light-text-secondary dark:text-dark-text-secondary text-sm rounded-md hover:bg-primary-100 dark:hover:bg-primary-900 cursor-pointer transition-colors"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>

        {/* Related Posts */}
        {relatedPosts.length > 0 && (
          <section className="border-t border-gray-200 dark:border-gray-700 pt-12">
            <h3 className="text-2xl font-bold text-light-text-primary dark:text-dark-text-primary mb-8">
              Related Posts
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedPosts.map((relatedPost) => (
                <RelatedPostCard key={relatedPost.id} post={relatedPost} />
              ))}
            </div>
          </section>
        )}
      </article>
    </div>
  );
};

const RelatedPostCard = ({ post }) => {
  const [imageError, setImageError] = useState(false);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <Link
      to={`/blog/${post.slug}`}
      className="block bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-lg transition-shadow group"
    >
      {/* Image */}
      <div className="relative h-32 bg-gray-200 dark:bg-gray-700 rounded-t-lg overflow-hidden">
        {!imageError ? (
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary-100 to-primary-200 dark:from-primary-900 dark:to-primary-800">
            <svg
              className="w-8 h-8 text-primary-600 dark:text-primary-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"
              />
            </svg>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="text-xs text-light-text-secondary dark:text-dark-text-secondary mb-2">
          {formatDate(post.publishDate)} • {post.readTime}
        </div>
        <h4 className="font-semibold text-light-text-primary dark:text-dark-text-primary line-clamp-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
          {post.title}
        </h4>
        <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary mt-2 line-clamp-2">
          {post.excerpt}
        </p>
      </div>
    </Link>
  );
};

export default BlogPostPage;
