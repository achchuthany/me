import { useState } from "react";
import { Link } from "react-router-dom";
import blogData from "../data/blog.json";

const BlogPreview = () => {
  const featuredPosts = blogData.posts.filter(
    (post) => post.featured && post.published
  );

  return (
    <section className="py-16 lg:py-24 bg-light-bg-secondary dark:bg-dark-bg-secondary transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-light-text-primary dark:text-dark-text-primary mb-4 lg:mb-6">
            Latest Blog Posts
          </h2>
          <p className="text-lg lg:text-xl text-light-text-secondary dark:text-dark-text-secondary max-w-3xl mx-auto leading-relaxed">
            Sharing my thoughts, tutorials, and insights about web development
            and technology.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-8 lg:mb-12">
          {featuredPosts.slice(0, 3).map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>

        {/* View All Posts Link */}
        <div className="text-center">
          <Link
            to="/blog"
            className="inline-flex items-center px-6 lg:px-8 py-3 lg:py-4 border-2 border-primary-600 text-primary-600 dark:text-primary-400 dark:border-primary-400 font-medium rounded-lg hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-all duration-300 hover:scale-105 text-sm lg:text-base"
          >
            View All Posts
            <svg
              className="ml-2 w-4 h-4 lg:w-5 lg:h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
};

const BlogCard = ({ post }) => {
  const [imageError, setImageError] = useState(false);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <Link to="/blog" className="block">
      <article className="bg-light-bg-primary dark:bg-dark-bg-primary border border-light-border-primary dark:border-dark-border-primary rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden group hover:scale-105">
        {/* Blog Image */}
        <div className="relative h-44 lg:h-48 bg-light-bg-tertiary dark:bg-dark-bg-tertiary overflow-hidden">
          {!imageError ? (
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary-100 to-primary-200 dark:from-primary-900 dark:to-primary-800">
              <div className="text-center">
                <svg
                  className="w-10 h-10 lg:w-12 lg:h-12 mx-auto text-primary-600 dark:text-primary-400 mb-2"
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
                <p className="text-primary-700 dark:text-primary-300 text-xs lg:text-sm font-medium">
                  Blog Image
                </p>
              </div>
            </div>
          )}

          {/* Category Badge */}
          <div className="absolute top-3 lg:top-4 left-3 lg:left-4">
            <span className="px-2 lg:px-3 py-1 bg-primary-600 text-white text-xs font-medium rounded-full shadow-sm">
              {post.category}
            </span>
          </div>
        </div>

        {/* Blog Content */}
        <div className="p-4 lg:p-6 space-y-3 lg:space-y-4">
          {/* Meta Information */}
          <div className="flex items-center text-xs lg:text-sm text-light-text-tertiary dark:text-dark-text-tertiary">
            <span>{formatDate(post.publishDate)}</span>
            <span className="mx-2">•</span>
            <span>{post.readTime}</span>
          </div>

          {/* Title */}
          <h3 className="text-lg lg:text-xl font-bold text-light-text-primary dark:text-dark-text-primary line-clamp-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-300">
            {post.title}
          </h3>

          {/* Excerpt */}
          <p className="text-light-text-secondary dark:text-dark-text-secondary text-sm lg:text-base leading-relaxed line-clamp-3">
            {post.excerpt}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            {post.tags.slice(0, 3).map((tag, index) => (
              <span
                key={index}
                className="px-2 lg:px-3 py-1 bg-light-bg-tertiary dark:bg-dark-bg-tertiary border border-light-border-secondary dark:border-dark-border-secondary text-light-text-tertiary dark:text-dark-text-tertiary text-xs lg:text-sm rounded-md font-medium"
              >
                #{tag}
              </span>
            ))}
            {post.tags.length > 3 && (
              <span className="px-2 lg:px-3 py-1 bg-light-bg-tertiary dark:bg-dark-bg-tertiary border border-light-border-secondary dark:border-dark-border-secondary text-light-text-tertiary dark:text-dark-text-tertiary text-xs lg:text-sm rounded-md font-medium">
                +{post.tags.length - 3}
              </span>
            )}
          </div>

          {/* Read More Link */}
          <div className="pt-2">
            <span className="inline-flex items-center text-primary-600 dark:text-primary-400 font-medium text-sm lg:text-base hover:text-primary-700 dark:hover:text-primary-300 transition-colors duration-300">
              Read More
              <svg
                className="ml-1 lg:ml-2 w-3 h-3 lg:w-4 lg:h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
};

export default BlogPreview;
