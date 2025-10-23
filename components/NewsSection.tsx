
import React from 'react';
import type { NewsArticle } from '../types';

interface NewsSectionProps {
  articles: NewsArticle[];
}

const NewsSection: React.FC<NewsSectionProps> = ({ articles }) => {
  if (articles.length === 0) {
    return null;
  }

  return (
    <section className="fade-in" style={{ animationDelay: '600ms' }}>
      <h2 className="text-3xl font-bold mb-6 text-cyan-300 tracking-wider uppercase">Latest News</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {articles.map(article => (
          <div key={article.id} className="group bg-black/20 hover:bg-black/40 rounded-lg overflow-hidden transition-all duration-300 ease-in-out">
            <div className="h-48 overflow-hidden">
              <img src={article.imageUrl} alt={article.title} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
            </div>
            <div className="p-6">
              <p className="text-sm text-gray-400">{article.date}</p>
              <h3 className="text-xl font-bold mt-2 mb-2 group-hover:text-cyan-300 transition-colors">{article.title}</h3>
              <p className="text-gray-300 text-sm leading-relaxed">{article.excerpt}</p>
              <a href="#" className="inline-block mt-4 text-cyan-400 font-semibold hover:text-cyan-200">Read More &rarr;</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default NewsSection;
