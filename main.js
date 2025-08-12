// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const navbar = document.querySelector('.navbar');
    const navLinksItems = document.querySelectorAll('.nav-links a');

    // Mobile menu toggle - only if elements exist
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            hamburger.classList.toggle('active');
            document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : 'auto';
        });
    }

    // Close mobile menu when clicking on a nav link
    if (navLinksItems.length > 0) {
        navLinksItems.forEach(link => {
            link.addEventListener('click', () => {
                if (navLinks && hamburger) {
                    navLinks.classList.remove('active');
                    hamburger.classList.remove('active');
                    document.body.style.overflow = 'auto';
                }
            });
        });
    }

    // Navbar scroll effect - only if navbar exists
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Form submission
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const formObject = {};
            formData.forEach((value, key) => {
                formObject[key] = value;
            });
            
            // Here you would typically send the form data to a server
            console.log('Form submitted:', formObject);
            
            // Show success message
            alert('Thank you for your message! We will get back to you soon.');
            this.reset();
        });
    }

    // Animate elements when they come into view
    const animateOnScroll = () => {
        const elements = document.querySelectorAll('.service-card, .about-content, .contact-container > div');
        
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (elementPosition < windowHeight - 100) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    };

    // Initial check for elements in view
    window.addEventListener('load', animateOnScroll);
    window.addEventListener('scroll', animateOnScroll);

    // Preloader
    const preloader = document.querySelector('.preloader');
    if (preloader) {
        // Hide preloader when page is fully loaded
        setTimeout(() => {
            preloader.style.opacity = '0';
            preloader.style.visibility = 'hidden';
            document.body.style.overflow = 'auto';
        }, 1000);
    }

    // Add preloader styles if not already added
    if (!document.getElementById('preloader-styles')) {
        const preloaderStyles = document.createElement('style');
        preloaderStyles.id = 'preloader-styles';
        preloaderStyles.textContent = `
            .preloader {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background-color: #000;
                display: flex;
                justify-content: center;
                align-items: center;
                z-index: 9999;
                transition: opacity 0.5s, visibility 0.5s;
            }
            
            .preloader .loader {
                width: 50px;
                height: 50px;
                border: 5px solid #f3f3f3;
                border-top: 5px solid #4e9f3d;
                border-radius: 50%;
                animation: spin 1s linear infinite;
            }
            
            @keyframes spin {
                0% { transform: rotate(0deg); }
                100% { transform: rotate(360deg); }
            }
            
            /* Pagination Styles */
            .pagination {
                display: flex;
                justify-content: center;
                margin-top: 40px;
                gap: 10px;
            }
            
            .pagination a {
                display: inline-flex;
                align-items: center;
                justify-content: center;
                width: 40px;
                height: 40px;
                background: #1a1a1a;
                color: #fff;
                border: 1px solid #333;
                border-radius: 5px;
                text-decoration: none;
                transition: all 0.3s ease;
            }
            
            .pagination a:hover,
            .pagination a.active {
                background: #4e9f3d;
                border-color: #4e9f3d;
                color: #fff;
            }
            
            .pagination a.next {
                width: auto;
                padding: 0 20px;
            }
            
            .blog-card {
                display: block;
                transition: opacity 0.3s ease, transform 0.3s ease;
            }
            
            .blog-card.hidden {
                display: none;
            }
        `;
        document.head.appendChild(preloaderStyles);
    }
    
    // Blog Pagination Functionality
    const blogPagination = document.querySelector('.pagination');
    if (blogPagination) {
        const postsPerPage = 3; // Show 3 posts per page
        const blogCards = document.querySelectorAll('.blog-card');
        const totalPages = Math.ceil(blogCards.length / postsPerPage);
        let currentPage = 1;
        
        // Update pagination controls based on total pages
        const paginationContainer = document.querySelector('.pagination');
        if (paginationContainer) {
            // Clear existing pagination except the prev/next buttons
            const prevBtn = paginationContainer.querySelector('.prev') || document.createElement('a');
            const nextBtn = paginationContainer.querySelector('.next') || document.createElement('a');
            
            // Clear all pagination
            paginationContainer.innerHTML = '';
            
            // Add prev button if not first page
            prevBtn.className = 'prev';
            prevBtn.href = 'javascript:void(0);';
            prevBtn.innerHTML = '<i class="fas fa-chevron-left"></i> Prev';
            paginationContainer.appendChild(prevBtn);
            
            // Add page numbers
            for (let i = 1; i <= totalPages; i++) {
                const pageLink = document.createElement('a');
                pageLink.href = 'javascript:void(0);';
                pageLink.textContent = i;
                if (i === 1) pageLink.classList.add('active');
                paginationContainer.appendChild(pageLink);
            }
            
            // Add next button if not last page
            nextBtn.className = 'next';
            nextBtn.href = 'javascript:void(0);';
            nextBtn.innerHTML = 'Next <i class="fas fa-chevron-right"></i>';
            paginationContainer.appendChild(nextBtn);
            
            // Hide next button if only one page
            if (totalPages <= 1) {
                nextBtn.style.display = 'none';
            }
        }
        
        // Function to update pagination
        function updatePagination() {
            // Update active page indicator
            const pageLinks = document.querySelectorAll('.pagination a');
            pageLinks.forEach(link => link.classList.remove('active'));
            const currentPageLink = Array.from(pageLinks).find(link => 
                parseInt(link.textContent) === currentPage
            );
            if (currentPageLink) currentPageLink.classList.add('active');
            
            // Show/hide blog cards based on current page
            blogCards.forEach((card, index) => {
                const startIndex = (currentPage - 1) * postsPerPage;
                const endIndex = startIndex + postsPerPage;
                if (index >= startIndex && index < endIndex) {
                    card.style.display = 'block';
                    setTimeout(() => card.classList.remove('hidden'), 10);
                } else {
                    card.classList.add('hidden');
                    setTimeout(() => card.style.display = 'none', 300);
                }
            });
            
            // Update next/previous button states
            const prevBtn = document.querySelector('.pagination a:first-child');
            const nextBtn = document.querySelector('.pagination a.next');
            
            if (prevBtn && !prevBtn.classList.contains('prev')) {
                prevBtn = null;
            }
            
            if (prevBtn) {
                prevBtn.style.visibility = currentPage === 1 ? 'hidden' : 'visible';
            }
            if (nextBtn) {
                nextBtn.style.visibility = currentPage >= totalPages ? 'hidden' : 'visible';
            }
        }
        
        // Initialize pagination
        updatePagination();
        
        // Handle pagination clicks
        blogPagination.addEventListener('click', (e) => {
            e.preventDefault();
            const target = e.target.closest('a');
            if (!target) return;
            
            if (target.classList.contains('next')) {
                if (currentPage < totalPages) currentPage++;
            } else if (target.classList.contains('prev')) {
                if (currentPage > 1) currentPage--;
            } else {
                const pageNum = parseInt(target.textContent);
                if (!isNaN(pageNum)) currentPage = pageNum;
            }
            
            updatePagination();
            
            // Scroll to top of blog section
            const blogSection = document.querySelector('.blog-section');
            if (blogSection) {
                window.scrollTo({
                    top: blogSection.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    }
});