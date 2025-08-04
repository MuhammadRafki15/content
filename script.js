// Blog Website JavaScript Functionality

// DOM Elements
const searchBtn = document.querySelector('.search-btn');
const searchModal = document.getElementById('searchModal');
const searchInput = document.getElementById('searchInput');
const searchClose = document.querySelector('.search-close');
const searchResults = document.getElementById('searchResults');
const themeToggle = document.querySelector('.theme-toggle');
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const navLinks = document.querySelectorAll('.nav-link');
const loadMoreBtn = document.querySelector('.load-more-btn');
const ctaBtn = document.querySelector('.cta-btn');
const newsletterForm = document.querySelector('.newsletter-form');

// Sample blog posts data for search functionality
const blogPosts = [
    {
        title: "The Future of Web Development: Trends to Watch in 2024",
        excerpt: "Explore the latest trends in web development including AI integration, serverless architecture, and progressive web apps.",
        category: "Technology",
        author: "John Doe",
        date: "December 15, 2024",
        readTime: "5 min read",
        image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=250&fit=crop"
    },
    {
        title: "10 Tips for Better Work-Life Balance",
        excerpt: "Discover practical strategies to maintain a healthy balance between your professional and personal life.",
        category: "Lifestyle",
        author: "Jane Smith",
        date: "December 12, 2024",
        readTime: "3 min read",
        image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=400&h=250&fit=crop"
    },
    {
        title: "Building a Successful Startup: Lessons Learned",
        excerpt: "Key insights and strategies from successful entrepreneurs who built thriving businesses from scratch.",
        category: "Business",
        author: "Mike Johnson",
        date: "December 10, 2024",
        readTime: "7 min read",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=250&fit=crop"
    },
    {
        title: "Complete Guide to Modern CSS Grid Layout",
        excerpt: "Master CSS Grid with this comprehensive tutorial covering all the essential properties and techniques.",
        category: "Tutorial",
        author: "John Doe",
        date: "December 8, 2024",
        readTime: "10 min read",
        image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&h=250&fit=crop"
    },
    {
        title: "The Science of Productivity: What Research Tells Us",
        excerpt: "Evidence-based strategies to boost your productivity and achieve your goals more effectively.",
        category: "Health",
        author: "Jane Smith",
        date: "December 5, 2024",
        readTime: "6 min read",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop"
    }
];

// Initialize the website
document.addEventListener('DOMContentLoaded', function() {
    initializeTheme();
    setupEventListeners();
    setupSmoothScrolling();
    setupScrollAnimations();
    setupLoadMoreFunctionality();
});

// Theme Management
function initializeTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
}

function updateThemeIcon(theme) {
    const icon = themeToggle.querySelector('i');
    if (theme === 'dark') {
        icon.className = 'fas fa-sun';
    } else {
        icon.className = 'fas fa-moon';
    }
}

// Search Functionality
function openSearch() {
    searchModal.classList.add('active');
    searchInput.focus();
    document.body.style.overflow = 'hidden';
}

function closeSearch() {
    searchModal.classList.remove('active');
    searchInput.value = '';
    searchResults.innerHTML = '';
    document.body.style.overflow = '';
}

function performSearch(query) {
    if (!query.trim()) {
        searchResults.innerHTML = '';
        return;
    }

    const results = blogPosts.filter(post => 
        post.title.toLowerCase().includes(query.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(query.toLowerCase()) ||
        post.category.toLowerCase().includes(query.toLowerCase())
    );

    displaySearchResults(results, query);
}

function displaySearchResults(results, query) {
    if (results.length === 0) {
        searchResults.innerHTML = `
            <div class="search-no-results">
                <p>No results found for "${query}"</p>
            </div>
        `;
        return;
    }

    const resultsHTML = results.map(post => `
        <div class="search-result-item">
            <div class="search-result-image">
                <img src="${post.image}" alt="${post.title}">
            </div>
            <div class="search-result-content">
                <h4><a href="#" onclick="closeSearch()">${post.title}</a></h4>
                <p>${post.excerpt}</p>
                <div class="search-result-meta">
                    <span class="category">${post.category}</span>
                    <span class="date">${post.date}</span>
                </div>
            </div>
        </div>
    `).join('');

    searchResults.innerHTML = `
        <div class="search-results-header">
            <p>Found ${results.length} result(s) for "${query}"</p>
        </div>
        ${resultsHTML}
    `;
}

// Mobile Menu Toggle
function toggleMobileMenu() {
    const nav = document.querySelector('.nav');
    nav.classList.toggle('mobile-active');
    
    const icon = mobileMenuToggle.querySelector('i');
    if (nav.classList.contains('mobile-active')) {
        icon.className = 'fas fa-times';
        document.body.style.overflow = 'hidden';
    } else {
        icon.className = 'fas fa-bars';
        document.body.style.overflow = '';
    }
}

// Navigation Active State
function updateActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPosition = window.scrollY + 100;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

// Smooth Scrolling
function setupSmoothScrolling() {
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
            
            // Close mobile menu if open
            const nav = document.querySelector('.nav');
            if (nav.classList.contains('mobile-active')) {
                toggleMobileMenu();
            }
        });
    });
}

// Scroll Animations
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe post cards for scroll animations
    const postCards = document.querySelectorAll('.post-card, .widget');
    postCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
}

// Load More Functionality
function setupLoadMoreFunctionality() {
    let loadedPosts = 4;
    const totalPosts = 20; // Simulated total number of posts
    
    function loadMorePosts() {
        const postsGrid = document.querySelector('.posts-grid');
        const additionalPosts = Math.min(4, totalPosts - loadedPosts);
        
        for (let i = 0; i < additionalPosts; i++) {
            const postIndex = (loadedPosts + i) % blogPosts.length;
            const post = blogPosts[postIndex];
            
            const postCard = createPostCard(post, loadedPosts + i + 1);
            postsGrid.appendChild(postCard);
        }
        
        loadedPosts += additionalPosts;
        
        if (loadedPosts >= totalPosts) {
            loadMoreBtn.style.display = 'none';
        }
        
        // Animate new posts
        const newPosts = postsGrid.querySelectorAll('.post-card:nth-last-child(-n+' + additionalPosts + ')');
        newPosts.forEach((post, index) => {
            post.style.opacity = '0';
            post.style.transform = 'translateY(20px)';
            setTimeout(() => {
                post.style.opacity = '1';
                post.style.transform = 'translateY(0)';
            }, index * 100);
        });
    }
    
    loadMoreBtn.addEventListener('click', loadMorePosts);
}

function createPostCard(post, index) {
    const article = document.createElement('article');
    article.className = 'post-card';
    article.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    
    // Simulate different dates
    const date = new Date();
    date.setDate(date.getDate() - index);
    const formattedDate = date.toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    });
    
    article.innerHTML = `
        <div class="post-image">
            <img src="${post.image}" alt="Post ${index}">
            <div class="post-category">${post.category}</div>
        </div>
        <div class="post-content">
            <h3><a href="#" class="post-title">${post.title}</a></h3>
            <p class="post-excerpt">${post.excerpt}</p>
            <div class="post-meta">
                <div class="author-info">
                    <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face" alt="Author" class="author-avatar">
                    <span class="author-name">${post.author}</span>
                </div>
                <span class="post-date">${formattedDate}</span>
            </div>
        </div>
    `;
    
    return article;
}

// Newsletter Subscription
function handleNewsletterSubmission(e) {
    e.preventDefault();
    const email = e.target.querySelector('input[type="email"]').value;
    
    if (email) {
        // Simulate subscription process
        const button = e.target.querySelector('button');
        const originalText = button.textContent;
        
        button.textContent = 'Subscribing...';
        button.disabled = true;
        
        setTimeout(() => {
            button.textContent = 'Subscribed!';
            button.style.background = 'var(--accent-color)';
            
            setTimeout(() => {
                button.textContent = originalText;
                button.disabled = false;
                button.style.background = '';
                e.target.reset();
            }, 2000);
        }, 1000);
    }
}

// CTA Button Scroll to Posts
function scrollToPosts() {
    const postsSection = document.getElementById('posts');
    const offsetTop = postsSection.offsetTop - 80;
    window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
    });
}

// Event Listeners Setup
function setupEventListeners() {
    // Search functionality
    searchBtn.addEventListener('click', openSearch);
    searchClose.addEventListener('click', closeSearch);
    searchInput.addEventListener('input', (e) => performSearch(e.target.value));
    
    // Theme toggle
    themeToggle.addEventListener('click', toggleTheme);
    
    // Mobile menu
    mobileMenuToggle.addEventListener('click', toggleMobileMenu);
    
    // Newsletter form
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', handleNewsletterSubmission);
    }
    
    // CTA button
    if (ctaBtn) {
        ctaBtn.addEventListener('click', scrollToPosts);
    }
    
    // Close search modal when clicking outside
    searchModal.addEventListener('click', function(e) {
        if (e.target === searchModal) {
            closeSearch();
        }
    });
    
    // Keyboard shortcuts
    document.addEventListener('keydown', function(e) {
        // ESC to close search
        if (e.key === 'Escape' && searchModal.classList.contains('active')) {
            closeSearch();
        }
        
        // Ctrl/Cmd + K to open search
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            openSearch();
        }
    });
    
    // Scroll events
    window.addEventListener('scroll', updateActiveNav);
    
    // Window resize events
    window.addEventListener('resize', function() {
        const nav = document.querySelector('.nav');
        if (window.innerWidth > 768 && nav.classList.contains('mobile-active')) {
            toggleMobileMenu();
        }
    });
}

// Additional CSS for search results and mobile menu
const additionalStyles = `
<style>
/* Search Results Styles */
.search-no-results {
    text-align: center;
    padding: 2rem;
    color: var(--text-muted);
}

.search-results-header {
    padding: 1rem;
    border-bottom: 1px solid var(--border-color);
    color: var(--text-secondary);
    font-size: 0.9rem;
}

.search-result-item {
    display: flex;
    gap: 1rem;
    padding: 1rem;
    border-bottom: 1px solid var(--border-color);
    transition: background 0.3s ease;
}

.search-result-item:hover {
    background: var(--bg-secondary);
}

.search-result-image {
    flex-shrink: 0;
}

.search-result-image img {
    width: 60px;
    height: 45px;
    object-fit: cover;
    border-radius: 0.5rem;
}

.search-result-content h4 {
    margin: 0 0 0.5rem 0;
}

.search-result-content h4 a {
    text-decoration: none;
    color: var(--text-primary);
    font-size: 0.9rem;
    font-weight: 500;
    transition: color 0.3s ease;
}

.search-result-content h4 a:hover {
    color: var(--primary-color);
}

.search-result-content p {
    color: var(--text-secondary);
    font-size: 0.8rem;
    margin: 0 0 0.5rem 0;
    line-height: 1.4;
}

.search-result-meta {
    display: flex;
    gap: 1rem;
    font-size: 0.75rem;
    color: var(--text-muted);
}

.search-result-meta .category {
    background: var(--primary-color);
    color: white;
    padding: 0.125rem 0.5rem;
    border-radius: 0.75rem;
}

/* Mobile Navigation Styles */
@media (max-width: 768px) {
    .nav {
        position: fixed;
        top: 0;
        left: -100%;
        width: 100%;
        height: 100vh;
        background: var(--bg-primary);
        z-index: 1500;
        transition: left 0.3s ease;
        padding-top: 80px;
    }
    
    .nav.mobile-active {
        left: 0;
    }
    
    .nav-list {
        display: flex;
        flex-direction: column;
        gap: 0;
        padding: 2rem;
    }
    
    .nav-list li {
        border-bottom: 1px solid var(--border-color);
    }
    
    .nav-link {
        display: block;
        padding: 1rem 0;
        font-size: 1.1rem;
    }
}
</style>
`;

// Inject additional styles
document.head.insertAdjacentHTML('beforeend', additionalStyles);

// Console welcome message
console.log('%c🎉 Blog Website Loaded Successfully!', 'color: #3b82f6; font-size: 16px; font-weight: bold;');
console.log('%c✨ Features: Search, Dark Mode, Mobile Menu, Smooth Scrolling', 'color: #8b5cf6; font-size: 14px;');
console.log('%c⌨️  Keyboard Shortcuts: Ctrl/Cmd + K (Search), ESC (Close)', 'color: #f59e0b; font-size: 12px;');