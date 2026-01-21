import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Play } from 'lucide-react';

const ProductModal = ({ product, onClose }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const mediaCount = product.gallery.length + 1; // +1 for Reels thumbnail

    const nextSlide = () => setCurrentIndex((prev) => (prev + 1) % mediaCount);
    const prevSlide = () => setCurrentIndex((prev) => (prev - 1 + mediaCount) % mediaCount);

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="modal-overlay"
            style={{
                position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                backgroundColor: 'rgba(0,0,0,0.95)', zIndex: 2000,
                display: 'flex', flexDirection: 'column'
            }}
        >
            {/* Header */}
            <div style={{ padding: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h4 style={{ color: '#fff', fontSize: '16px', fontWeight: 600 }}>Chi tiết sản phẩm</h4>
                <button onClick={onClose} style={{ background: 'none', border: 'none', color: '#fff' }}>
                    <X size={28} />
                </button>
            </div>

            {/* Slider Content */}
            <div style={{ flex: 1, position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', touchAction: 'none' }}>
                <AnimatePresence mode="wait">
                    {currentIndex < product.gallery.length ? (
                        <motion.img
                            key={`img-${currentIndex}`}
                            src={product.gallery[currentIndex]}
                            initial={{ x: 100, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            exit={{ x: -100, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            drag="x"
                            dragConstraints={{ left: 0, right: 0 }}
                            onDragEnd={(e, { offset, velocity }) => {
                                const swipe = offset.x;
                                if (swipe < -50) nextSlide();
                                else if (swipe > 50) prevSlide();
                            }}
                            style={{ width: '100%', height: 'auto', maxHeight: '70vh', objectFit: 'contain', cursor: 'grab' }}
                        />
                    ) : (
                        <motion.div
                            key="reels-slide"
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            drag="x"
                            dragConstraints={{ left: 0, right: 0 }}
                            onDragEnd={(e, { offset, velocity }) => {
                                const swipe = offset.x;
                                if (swipe < -50) nextSlide();
                                else if (swipe > 50) prevSlide();
                            }}
                            style={{ position: 'relative', width: '90%', maxWidth: '400px', aspectRatio: '4/5', cursor: 'grab' }}
                        >
                            <img src={product.img} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '12px', opacity: 0.5 }} />
                            <a
                                href={product.reelUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{
                                    position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
                                    display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px',
                                    textDecoration: 'none', color: '#fff'
                                }}
                            >
                                <div style={{ background: 'rgba(212, 175, 55, 0.9)', padding: '20px', borderRadius: '50%', boxShadow: '0 0 30px var(--primary-glow)' }}>
                                    <Play fill="white" size={40} />
                                </div>
                                <span style={{ fontSize: '14px', fontWeight: 600, textAlign: 'center' }}>
                                    Xem video thực tế tại Facebook<br />
                                    <span style={{ fontSize: '12px', opacity: 0.7 }}>(실제 착용 영상 보기)</span>
                                </span>
                            </a>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Navigation Arrows */}
                <button onClick={prevSlide} style={{ position: 'absolute', left: '10px', background: 'rgba(0,0,0,0.3)', border: 'none', color: '#fff', borderRadius: '50%', padding: '8px' }}>
                    <ChevronLeft size={32} />
                </button>
                <button onClick={nextSlide} style={{ position: 'absolute', right: '10px', background: 'rgba(0,0,0,0.3)', border: 'none', color: '#fff', borderRadius: '50%', padding: '8px' }}>
                    <ChevronRight size={32} />
                </button>

                {/* Indicators */}
                <div style={{ position: 'absolute', bottom: '20px', display: 'flex', gap: '8px' }}>
                    {[...Array(mediaCount)].map((_, i) => (
                        <div key={i} style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: i === currentIndex ? 'var(--primary)' : 'rgba(255,255,255,0.3)' }} />
                    ))}
                </div>
            </div>

            {/* Footer CTA */}
            <div style={{ padding: '30px 20px 40px', background: 'var(--bg-card)', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                <div style={{ marginBottom: '20px' }}>
                    <h3 style={{ fontSize: '18px', color: '#fff', marginBottom: '4px' }}>{product.name}</h3>
                    <p style={{ color: 'var(--primary)', fontSize: '20px', fontWeight: 700 }}>{product.promoPrice}</p>
                </div>
                <a href="https://zalo.me/0932734985" className="btn btn-primary pulse" target="_blank" rel="noopener noreferrer" style={{ width: '100%', padding: '20px', gap: '12px' }}>
                    <img src="/img/zalo-icon.svg" alt="Zalo" style={{ width: '24px', height: '24px' }} />
                    Nhận giá ưu đãi (Zalo)
                </a>
                <p style={{ fontSize: '11px', color: 'var(--text-dim)', textAlign: 'center', marginTop: '12px' }}>
                    💡 Nếu không mở được, hãy tìm Zalo số: 0932734985
                </p>
            </div>
        </motion.div>
    );
};

export default ProductModal;
