import React from 'react';
import { motion } from 'framer-motion';

const ProductCard = ({ product, onOpen }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="product-card glass-card"
            style={{ overflow: 'hidden', border: 'none', position: 'relative' }}
            onClick={() => onOpen(product)}
        >
            {/* Seoul Trend Tag */}
            <div style={{
                position: 'absolute',
                top: '15px',
                left: '15px',
                background: 'rgba(212, 175, 55, 0.9)',
                color: 'black',
                padding: '4px 10px',
                borderRadius: '2px',
                fontSize: '11px',
                fontWeight: '700',
                zIndex: 10,
                letterSpacing: '0.5px'
            }}>
                Xu hướng Seoul
            </div>

            {/* 50% Discount Badge */}
            <div style={{
                position: 'absolute',
                top: '15px',
                right: '15px',
                background: 'linear-gradient(45deg, #FF4B2B, #FF416C)',
                color: 'white',
                padding: '6px 12px',
                borderRadius: '4px',
                fontSize: '14px',
                fontWeight: '800',
                zIndex: 10,
                boxShadow: '0 4px 10px rgba(255, 75, 43, 0.4)'
            }}>
                -50%
            </div>

            <div className="aspect-4-5" style={{ borderRadius: '12px 12px 0 0', border: 'none', position: 'relative' }}>
                <img src={product.img} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', border: 'none' }} />
                <div style={{
                    position: 'absolute', bottom: '15px', left: 0, right: 0,
                    textAlign: 'center', color: '#fff', fontSize: '11px',
                    background: 'rgba(0,0,0,0.5)', padding: '6px'
                }}>
                    Chạm để xem chi tiết & Video
                </div>
            </div>
            <div style={{ padding: '24px 20px', textAlign: 'left', background: 'transparent' }}>
                <h3 style={{ fontSize: '18px', marginBottom: '8px', fontWeight: 600, color: '#fff', lineHeight: 1.4 }}>{product.name}</h3>

                <div style={{ marginBottom: '24px' }}>
                    <p style={{ color: 'var(--text-dim)', fontSize: '12px', marginBottom: '4px' }}>
                        Giá ưu đãi độc quyền tháng 2
                    </p>
                    <p style={{ color: 'var(--text-dim)', fontSize: '13px', textDecoration: 'line-through', marginBottom: '4px' }}>
                        {product.normalPrice}
                    </p>
                    <p style={{ color: 'var(--primary)', fontSize: '20px', fontWeight: 800, letterSpacing: '0.5px' }}>
                        {product.promoPrice}
                    </p>
                </div>

                <a href="https://zalo.me/0932734985" className="btn btn-primary pulse"
                    onClick={(e) => e.stopPropagation()}
                    target="_blank" rel="noopener noreferrer"
                    style={{ width: '100%', fontSize: '13px', borderRadius: '4px', gap: '8px' }}
                >
                    <img src="/img/zalo-icon.svg" alt="Zalo" style={{ width: '18px', height: '18px' }} />
                    Nhận giá ưu đãi (Zalo)
                </a>
                <p style={{ fontSize: '10px', color: 'var(--text-dim)', textAlign: 'center', marginTop: '8px' }}>
                    Tìm Zalo: 0932734985
                </p>
            </div>
        </motion.div>
    );
};

export default ProductCard;
