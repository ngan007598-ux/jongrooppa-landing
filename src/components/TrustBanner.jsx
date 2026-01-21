import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Clock, MessageCircle } from 'lucide-react';

const TrustBanner = () => {
    return (
        <section className="trust-banner" style={{ padding: '60px 20px' }}>
            <div className="glass-card" style={{ padding: '40px 24px', display: 'flex', flexDirection: 'column', gap: '32px' }}>
                <motion.div
                    initial={{ opacity: 0, x: -15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4 }}
                    style={{ display: 'flex', alignItems: 'center', gap: '20px' }}
                >
                    <div style={{ background: 'rgba(212, 175, 55, 0.1)', padding: '12px', borderRadius: '50%' }}>
                        <CheckCircle size={24} color="#D4AF37" />
                    </div>
                    <div>
                        <p style={{ fontSize: '14px', fontWeight: 600, color: '#fff', marginBottom: '2px' }}>Nhập khẩu trực tiếp 100% từ Hàn Quốc</p>
                        <p style={{ fontSize: '12px', color: 'var(--text-dim)' }}>한국 직수입 제품</p>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: -15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1, duration: 0.4 }}
                    style={{ display: 'flex', alignItems: 'center', gap: '20px' }}
                >
                    <div style={{ background: 'rgba(212, 175, 55, 0.1)', padding: '12px', borderRadius: '50%' }}>
                        <Clock size={24} color="#D4AF37" />
                    </div>
                    <div>
                        <p style={{ fontSize: '14px', fontWeight: 600, color: '#fff', marginBottom: '2px' }}>Giá tốt nhất không qua trung gian</p>
                        <p style={{ fontSize: '12px', color: 'var(--text-dim)' }}>중간 유통 없는 최저가</p>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: -15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2, duration: 0.4 }}
                    style={{ display: 'flex', alignItems: 'center', gap: '20px' }}
                >
                    <div style={{ background: 'rgba(212, 175, 55, 0.1)', padding: '12px', borderRadius: '50%' }}>
                        <MessageCircle size={24} color="#D4AF37" />
                    </div>
                    <div>
                        <p style={{ fontSize: '14px', fontWeight: 600, color: '#fff', marginBottom: '2px' }}>Thiết kế chuẩn K-Drama</p>
                        <p style={{ fontSize: '12px', color: 'var(--text-dim)' }}>한국 드라마 스타일 디자인</p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default TrustBanner;
