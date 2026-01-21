import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
    return (
        <section className="hero" style={{ padding: 0, position: 'relative', overflow: 'hidden' }}>
            <motion.div
                initial={{ scale: 1.05, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="aspect-4-5"
                style={{ borderRadius: 0 }}
            >
                <img src="/img/hero_main.jpg" alt="Hero Jewelry" />
                <div style={{
                    position: 'absolute',
                    top: 0, left: 0, right: 0, bottom: 0,
                    background: 'linear-gradient(to bottom, transparent 60%, var(--bg-dark) 100%)'
                }} />
            </motion.div>

            <div className="hero-content" style={{ padding: '40px 20px', textAlign: 'center', marginTop: '-80px', position: 'relative' }}>
                <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <p style={{ color: 'var(--primary)', fontSize: '13px', letterSpacing: '2px', marginBottom: '12px', fontWeight: 600 }}>PREMIUM K-STYLE</p>
                    <h1 style={{ fontSize: '24px', marginBottom: '12px', lineHeight: 1.3, fontWeight: 800, color: '#fff' }}>
                        <motion.span
                            animate={{
                                color: ["#fff", "var(--primary)", "#fff"],
                            }}
                            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                            style={{ display: 'block', marginBottom: '4px' }}
                        >
                            Trang sức Hàn Quốc cao cấp
                        </motion.span>
                        <span className="shimmer-text" style={{ fontSize: '20px', display: 'block' }}>
                            Đẹp thời thượng, Giá tận xưởng
                        </span>
                    </h1>
                    <p style={{ fontSize: '14px', color: 'var(--text-dim)', marginBottom: '32px', lineHeight: 1.6, maxWidth: '280px', margin: '0 auto 32px' }}>
                        Sở hữu trang sức chuẩn K-Style trực tiếp từ Hàn Quốc với mức giá ưu đãi nhất.
                    </p>
                </motion.div>

                <motion.div
                    initial={{ y: 15, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.3, duration: 0.4 }}
                    className="cta-group"
                    style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}
                >
                    <a href="https://zalo.me/0932734985" className="btn btn-primary pulse" target="_blank" rel="noopener noreferrer" style={{ gap: '12px' }}>
                        <img src="/img/zalo-icon.svg" alt="Zalo" style={{ width: '24px', height: '24px' }} />
                        Nhận tư vấn qua Zalo
                    </a>
                    <p style={{ fontSize: '11px', color: 'var(--text-dim)', marginTop: '-4px' }}>
                        💡 Nếu nút không hoạt động, hãy tìm Zalo số: 0932734985
                    </p>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                        <a href="https://www.tiktok.com/@ngan7598?_r=1&_t=ZS-93DhUgDUPT7" className="btn btn-outline" target="_blank" rel="noopener noreferrer" style={{ gap: '8px' }}>
                            <img src="/img/tiktok-icon-new.png" alt="TikTok" style={{ width: '24px', height: '24px', borderRadius: '4px' }} />
                            TikTok
                        </a>
                        <a href="https://www.facebook.com/manho2019" className="btn btn-outline" target="_blank" rel="noopener noreferrer" style={{ gap: '8px' }}>
                            <img src="/img/facebook-icon.svg" alt="Facebook" style={{ width: '18px', height: '18px' }} />
                            Facebook
                        </a>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
