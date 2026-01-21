import React from 'react';
import ProductCard from './ProductCard';

const products = [
    {
        id: 1, name: "Premium Diamond Trio", normalPrice: "6,580,000vnd", promoPrice: "3,200,000vnd", img: "/img/prod_1.png",
        gallery: ["/img/prod_1.png", "/img/prod_2.png", "/img/prod_3.png", "/img/prod_4.png", "/img/prod_5.png"],
        reelUrl: "https://www.facebook.com/reels/868192665306917/"
    },
    {
        id: 2, name: "Luxury Cross Necklace", normalPrice: "4,580,000vnd", promoPrice: "1,800,000vnd", img: "/img/prod_2.png",
        gallery: ["/img/prod_2.png", "/img/prod_1.png", "/img/prod_3.png", "/img/prod_4.png", "/img/prod_5.png"],
        reelUrl: "https://www.facebook.com/reels/868192665306917/"
    },
    {
        id: 3, name: "Elegant Brilliance Curve", normalPrice: "6,980,000vnd", promoPrice: "3,800,000vnd", img: "/img/prod_3.png",
        gallery: ["/img/prod_3.png", "/img/prod_1.png", "/img/prod_2.png", "/img/prod_4.png", "/img/prod_5.png"],
        reelUrl: "https://www.facebook.com/reels/868192665306917/"
    },
    {
        id: 4, name: "Classic Solitaire Pendant", normalPrice: "6,580,000vnd", promoPrice: "3,200,000vnd", img: "/img/prod_4.png",
        gallery: ["/img/prod_4.png", "/img/prod_1.png", "/img/prod_2.png", "/img/prod_3.png", "/img/prod_5.png"],
        reelUrl: "https://www.facebook.com/reels/868192665306917/"
    },
    {
        id: 5, name: "Golden Glow Collection", normalPrice: "6,580,000vnd", promoPrice: "3,200,000vnd", img: "/img/prod_5.png",
        gallery: ["/img/prod_5.png", "/img/prod_1.png", "/img/prod_2.png", "/img/prod_3.png", "/img/prod_4.png"],
        reelUrl: "https://www.facebook.com/reels/868192665306917/"
    }
];

const ProductGrid = ({ onOpen }) => {
    return (
        <section className="product-grid" style={{ padding: '20px', display: 'grid', gridTemplateColumns: '1fr', gap: '24px' }}>
            {products.map(product => (
                <ProductCard key={product.id} product={product} onOpen={onOpen} />
            ))}
        </section>
    );
};

export default ProductGrid;
