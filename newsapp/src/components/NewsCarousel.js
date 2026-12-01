import React, { useEffect, useState } from 'react';
import './news-carousel.css';

const NewsCarousel = () => {
  const [articles, setArticles] = useState([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    const fetchHeadlines = async () => {
      try {
        const backendUrl = process.env.REACT_APP_API_URL || '';
        const response = await fetch(
          `${backendUrl}/api/v1/news?country=us&category=general&pageSize=5&page=1`
        );

        if (!response.ok) {
          throw new Error('Unable to load headlines');
        }

        const data = await response.json();
        const headlines = (data.articles || []).filter(
          article => article.title && article.title !== '[Removed]'
        );

        if (!cancelled) {
          setArticles(headlines);
        }
      } catch (error) {
        console.error('Error fetching carousel headlines:', error);
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchHeadlines();

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (articles.length < 2) return undefined;

    const timer = window.setInterval(() => {
      setActiveIndex(index => (index + 1) % articles.length);
    }, 6000);

    return () => window.clearInterval(timer);
  }, [articles.length]);

  const changeSlide = step => {
    setActiveIndex(index => (index + step + articles.length) % articles.length);
  };

  if (loading || articles.length === 0) return null;

  const article = articles[activeIndex];
  const backgroundImage = article.urlToImage
    ? `linear-gradient(90deg, rgba(8, 16, 31, .88), rgba(8, 16, 31, .2)), url("${article.urlToImage}")`
    : undefined;

  return (
    <section className="news-carousel" aria-label="Latest news">
      <div
        className="news-carousel-image"
        style={{ backgroundImage }}
      />

      <div className="news-carousel-content">
        <span className="news-carousel-kicker">LATEST NEWS</span>
        <h2>{article.title}</h2>

        {article.description && <p>{article.description}</p>}

        <a href={article.url} target="_blank" rel="noreferrer">
          Read full story <span aria-hidden="true">↗</span>
        </a>
      </div>

      <div className="news-carousel-controls">
        <button
          type="button"
          aria-label="Previous headline"
          onClick={() => changeSlide(-1)}
        >
          ‹
        </button>

        <span>{activeIndex + 1} / {articles.length}</span>

        <button
          type="button"
          aria-label="Next headline"
          onClick={() => changeSlide(1)}
        >
          ›
        </button>
      </div>
    </section>
  );
};

export default NewsCarousel;