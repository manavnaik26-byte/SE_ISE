import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import NewsItem from "./NewsItem";

function MyFeed() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [articles, setArticles] = useState([]);
  const [articlesLoading, setArticlesLoading] = useState(false);

  const backendurl = process.env.REACT_APP_API_URL;
  const navigate = useNavigate();

  const categoryImages = {
    technology: "/assets/images/technology.jpg",
    business: "/assets/images/business.jpg",
    sports: "/assets/images/sports.jpg",
    entertainment: "/assets/images/entertainment.jpg",
    health: "/assets/images/health.jpg",
    science: "/assets/images/science.jpg",
    general: "/assets/images/general.jpg",
  };

  const fetchTopCategories = async () => {
    try {
      const response = await fetch(`${backendurl}/api/v1/user/top-categories`, {
        method: "GET",
        headers: {
          "auth-token": localStorage.getItem("token"),
        },
      });

      const data = await response.json();

      if (data.success) {
        setCategories(data.topCategories);
        await fetchRecommendedArticles(data.topCategories);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const fetchRecommendedArticles = async (topCategories) => {
    setArticlesLoading(true);

    try {
      const requests = topCategories.map(async (item) => {
        const url = `${backendurl}/api/v1/news?category=${item.category}&pageSize=10&page=1`;

        const response = await fetch(url);
        const data = await response.json();

        return (data.articles || []).map((article) => ({
          ...article,
          category: item.category,
        }));
      });

      const results = await Promise.all(requests);

      const combinedArticles = results.flat();

      // Shuffle articles
      for (let i = combinedArticles.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [combinedArticles[i], combinedArticles[j]] = [
          combinedArticles[j],
          combinedArticles[i],
        ];
      }

      setArticles(combinedArticles);
    } catch (error) {
      console.log("Error fetching recommended articles:", error);
    } finally {
      setArticlesLoading(false);
    }
  };

  useEffect(() => {
    fetchTopCategories();
  }, []);

  if (loading) return <h3>Loading your feed...</h3>;

  return (
    <div className="container my-5">
      <h2 className="mb-4 title" style={{ marginTop: "70px" }}>
        My Feed
      </h2>

      <h4 className="mb-3">Your Top Categories</h4>

      {categories.length === 0 ? (
        <p>Read some articles to personalize your feed!</p>
      ) : (
        <div className="row">
          {categories.map((item) => (
            <div className="col-md-4 col-sm-6 mb-4" key={item.category}>
              <div
                className="card shadow-sm h-100"
                style={{ cursor: "pointer" }}
                onClick={() => navigate(`/${item.category}`)}
              >
                <img
                  src={
                    categoryImages[item.category] ||
                    "/assets/images/general.jpg"
                  }
                  className="card-img-top"
                  alt={item.category}
                  style={{
                    height: "180px",
                    objectFit: "cover",
                  }}
                />

                <div className="card-body">
                  <h5 className="card-title text-capitalize">
                    {item.category}
                  </h5>

                  <p className="card-text text-muted">
                    {item.count} articles read
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      <hr className="my-4" />

      <h3 className="mb-4">Recommended For You</h3>

      {articlesLoading ? (
        <h5>Loading recommended articles...</h5>
      ) : articles.length === 0 ? (
        <p>No recommended articles available.</p>
      ) : (
        <div className="row">
          {articles.map((article) => (
            <div className="news-card-column" key={article.url}>
              <NewsItem
              showCategory={true}
                backendurl={backendurl}
                title={article.title || "No Title"}
                description={article.description || "No Description"}
                imageUrl={article.urlToImage}
                newsUrl={article.url}
                author={article.author}
                date={article.publishedAt}
                source={article.source?.name}
                category={article.category}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyFeed;
