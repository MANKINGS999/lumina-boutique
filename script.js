const products = [
    {
        id: 1,
        name: "Artisan Leather Handbag",
        category: "Accessories",
        price: "$295.00",
        image: "assets/images/product_handbag.png"
    },
    {
        id: 2,
        name: "Silk Cashmere Scarf",
        category: "Essentials",
        price: "$120.00",
        image: "assets/images/product_scarf.png"
    },
    {
        id: 3,
        name: "Classic Chelsea Boots",
        category: "Footwear",
        price: "$350.00",
        image: "assets/images/product_boots.png"
    },
    {
        id: 4,
        name: "Wool Blend Trench",
        category: "Outerwear",
        price: "$450.00",
        image: "https://placehold.co/600x800/d7ccc8/5d4037?text=Coat" // Fallback/Placeholder
    }
];

// Fallback images if local ones aren't generated yet
const fallbackImages = {
    hero: "https://placehold.co/1920x1080/ejebe9/5d4037?text=Lumina+Boutique",
    product: "https://placehold.co/600x800/f5f5f5/5d4037?text=Product"
};

document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    setupStickyHeader();
    loadHeroImage();
});

function loadHeroImage() {
    const heroBg = document.getElementById('hero-bg');
    // Try to load the generated image, fallback if needed
    const img = new Image();
    img.src = 'assets/images/hero_banner.png';
    img.onload = () => {
        heroBg.style.backgroundImage = `url('${img.src}')`;
    };
    img.onerror = () => {
        heroBg.style.backgroundImage = `url('${fallbackImages.hero}')`;
    };
}

function renderProducts() {
    const grid = document.getElementById('product-grid');
    grid.innerHTML = products.map(product => `
        <article class="product-card">
            <div class="product-image-container">
                <img src="${product.image}" 
                     alt="${product.name}" 
                     class="product-image"
                     onerror="this.src='${fallbackImages.product}'">
                <div class="product-actions">
                    <button class="action-btn" aria-label="Add to Wishlist"><i class="far fa-heart"></i></button>
                    <button class="action-btn" aria-label="View Details"><i class="far fa-eye"></i></button>
                </div>
            </div>
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <h3 class="product-title">${product.name}</h3>
                <div class="product-price">${product.price}</div>
            </div>
        </article>
    `).join('');
}

function setupStickyHeader() {
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
            header.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
        } else {
            header.style.boxShadow = 'none';
            header.style.backgroundColor = 'rgba(245, 245, 245, 0.95)';
        }
    });
}
