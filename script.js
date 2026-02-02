// Function to filter news articles
function filterNews(category) {
    const articles = document.querySelectorAll('.news-item');
    
    articles.forEach(article => {
        if (category === 'all' || article.classList.contains(category)) {
            article.classList.add('show');
        } else {
            article.classList.remove('show');
        }
    });
}

// Show all articles on page load
window.onload = function() {
    filterNews('all');
};