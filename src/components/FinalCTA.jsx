import React from 'react';
import { motion } from 'framer-motion';

const FinalCTA = () => {
    return (
        <section className="final-cta" style={{
            textAlign: 'center',
            padding: '120px 20px 180px',
            position: 'relative',
            overflow: 'hidden',
            background: '#000'
        }}>
            {/* Immersive Fixed Background Image with Blur */}
            <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                zIndex: 0,
                backgroundImage: 'url(/img/cta-bg-sunset.jpg)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                filter: 'brightness(0.4) contrast(1.05) blur(1px)', // Darker for depth, slight blur for text focus
                transform: 'scale(1.02)'
            }} />

            {/* Overlay to ensure contrast */}
            <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: 'linear-gradient(to bottom, #000 0%, rgba(0,0,0,0.5) 50%, rgba(0,0,0,0.8) 100%)', // Seamless transition from black section
                zIndex: 1
            }} />

            <div className="container" style={{ position: 'relative', zIndex: 2 }}>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <div style={{ marginBottom: '32px' }}>
                        <p style={{ color: '#D4AF37', letterSpacing: '4px', fontSize: '13px', marginBottom: '8px', fontWeight: 700, opacity: 0.9 }}>CHỈ CÒN 3 NGÀY</p>
                        <h2 className="shimmer-text" style={{
                            marginBottom: '12px',
                            fontSize: '22px', // Fine-tuned to 22px for a precise two-line layout
                            fontWeight: 700,
                            lineHeight: 1.4,
                            color: '#fff',
                            textShadow: '0 2px 15px rgba(0,0,0,0.8)',
                            background: 'linear-gradient(90deg, #fff 0%, #D4AF37 50%, #fff 100%)',
                            backgroundSize: '200% auto',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            animation: 'shine 4s linear infinite' // Slower, more elegant shimmer
                        }}>
                            Dừng bỏ lỡ cơ hội sở hữu<br />trang sức Hàn Quốc giá tốt nhất!
                        </h2>
                        <div style={{ width: '40px', height: '2px', background: '#D4AF37', margin: '16px auto', borderRadius: '2px', opacity: 0.6 }} />
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', alignItems: 'center' }}>
                        <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.7)', marginBottom: '16px', maxWidth: '320px', lineHeight: 1.5 }}>
                            Hãy truy cập cửa hàng của chúng tôi ngay bây giờ để khám phá thêm nhiều bộ sưu tập trang sức.
                        </p>
                        <a href="https://themes.sapo.vn/demo/f1genz-jewelry" className="btn btn-primary pulse" target="_blank" rel="noopener noreferrer" style={{
                            padding: '22px 60px',
                            background: '#00FFD8',
                            color: '#000',
                            fontWeight: 900,
                            position: 'relative',
                            boxShadow: '0 0 30px rgba(0, 255, 216, 0.4)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            overflow: 'visible',
                            textShadow: '0 1px 2px rgba(255,255,255,0.3)',
                            borderRadius: '50px',
                            minWidth: '320px'
                        }}>
                            <span style={{ fontSize: '17px', whiteSpace: 'nowrap', marginRight: '30px' }}>Xem thêm bộ sưu tập</span>
                            <img
                                src="/img/cta-rings.png"
                                alt="Luxury Rings"
                                style={{
                                    position: 'absolute',
                                    right: '5px',
                                    top: '50%',
                                    transform: 'translateY(-50%)',
                                    width: '85px',
                                    height: 'auto',
                                    filter: 'drop-shadow(0 0 8px rgba(255, 255, 255, 0.6))'
                                }}
                            />
                        </a>
                        <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.5)', marginTop: '4px' }}>
                            Tham khảo trọn bộ sưu tập trang sức mới nhất từ Hàn Quốc.
                        </p>

                        <div style={{ display: 'flex', justifyContent: 'center', gap: '32px', marginTop: '32px' }}>
                            <a href="https://www.tiktok.com/@ngan7598?_r=1&_t=ZS-93DhUgDUPT7" target="_blank" rel="noopener noreferrer" style={{ color: '#fff', textDecoration: 'none', fontSize: '13px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <img src="/img/tiktok-icon-new.png" alt="TikTok" style={{ width: '22px', height: '22px', borderRadius: '4px' }} />
                                TikTok
                            </a>
                            <a href="https://www.facebook.com/manho2019" target="_blank" rel="noopener noreferrer" style={{ color: '#fff', textDecoration: 'none', fontSize: '13px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <img src="/img/facebook-icon.svg" alt="Facebook" style={{ width: '16px', height: '16px' }} />
                                Facebook
                            </a>
                        </div>
                    </div>
                </motion.div>

                <footer style={{ marginTop: '100px', fontSize: '11px', color: 'rgba(255,255,255,0.4)', letterSpacing: '1px' }}>
                    <p>© 2026 K-JEWELRY VIETNAM. CHUYÊN TRANG SỨC HÀN QUỐC GIÁ XƯỞNG.</p>
                </footer>
            </div>

            {/* Sticky Footer CTA - Always visible at bottom */}
            <div style={{
                position: 'fixed',
                bottom: '24px',
                left: '20px',
                right: '20px',
                zIndex: 1000,
            }}>
                <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                    {/* Consultant Mascot with Dynamic Animation */}
                    <motion.div
                        initial={{ x: -20, opacity: 0, scale: 0.8 }}
                        animate={{
                            x: 0,
                            opacity: 1,
                            scale: [1, 1.05, 1],
                            y: [0, -5, 0]
                        }}
                        transition={{
                            delay: 0.8,
                            duration: 0.5,
                            scale: { repeat: Infinity, duration: 3, ease: "easeInOut" },
                            y: { repeat: Infinity, duration: 2.5, ease: "easeInOut" }
                        }}
                        style={{
                            position: 'absolute',
                            left: '5px',
                            bottom: '10px',
                            zIndex: 1001,
                            pointerEvents: 'none'
                        }}
                    >
                        <div style={{
                            width: '90px',
                            height: '90px',
                            borderRadius: '50%',
                            overflow: 'hidden',
                            border: '3px solid #D4AF37',
                            boxShadow: '0 10px 25px rgba(0,0,0,0.5), 0 0 20px rgba(212, 175, 55, 0.4)',
                            background: '#fff'
                        }}>
                            <img
                                src="/img/consultant.png"
                                alt="Consultant"
                                style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }}
                            />
                        </div>
                        {/* Status Indicator */}
                        <div style={{
                            position: 'absolute',
                            bottom: '8px',
                            right: '8px',
                            width: '16px',
                            height: '16px',
                            background: '#4CAF50',
                            borderRadius: '50%',
                            border: '2px solid #000',
                            boxShadow: '0 0 10px #4CAF50'
                        }}></div>
                    </motion.div>

                    <a href="https://zalo.me/0932734985" className="btn" target="_blank" rel="noopener noreferrer" style={{
                        boxShadow: '0 20px 50px rgba(0,0,0,0.9), 0 0 30px rgba(212, 175, 55, 0.4), inset 0 0 15px rgba(255, 255, 255, 0.2)',
                        width: '100%',
                        backdropFilter: 'blur(15px)',
                        background: 'linear-gradient(45deg, #8B6B1D 0%, #D4AF37 45%, #FFF0BE 50%, #D4AF37 55%, #8B6B1D 100%)',
                        backgroundSize: '200% auto',
                        animation: 'shine 4s linear infinite',
                        border: '1px solid rgba(255, 255, 255, 0.3)',
                        padding: '24px 20px 24px 105px',
                        fontWeight: 900,
                        fontSize: '17px',
                        letterSpacing: '1px',
                        color: '#000',
                        borderRadius: '12px',
                        textShadow: '0 1px 1px rgba(255,255,255,0.3)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        textDecoration: 'none'
                    }}>
                        NHẬN TƯ VẤN ZALO NGAY
                    </a>
                </div>
            </div>
        </section>
    );
};

export default FinalCTA;
