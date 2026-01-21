import React, { useState } from 'react';
import Hero from './components/Hero';
import ProductGrid from './components/ProductGrid';
import TrustBanner from './components/TrustBanner';
import FinalCTA from './components/FinalCTA';
import ProductModal from './components/ProductModal';
import { motion, AnimatePresence } from 'framer-motion';

const App = () => {
    const [selectedProduct, setSelectedProduct] = useState(null);

    return (
        <div className="app-container">
            <div className="bg-glow-container">
                <motion.div
                    animate={{ x: [0, 50, -30, 0], y: [0, 80, 20, 0] }}
                    transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                    className="glow-orb"
                    style={{ width: '500px', height: '500px', background: 'radial-gradient(circle, #D4AF37 0%, transparent 70%)', top: '-10%', left: '-15%', opacity: 0.15 }}
                />
                <motion.div
                    animate={{ x: [0, -40, 60, 0], y: [0, -60, -20, 0] }}
                    transition={{ duration: 30, repeat: Infinity, ease: "linear", delay: 2 }}
                    className="glow-orb"
                    style={{ width: '450px', height: '450px', background: 'radial-gradient(circle, #B8860B 0%, transparent 70%)', bottom: '15%', right: '-10%', opacity: 0.2 }}
                />
                <motion.div
                    animate={{ scale: [1, 1.2, 0.9, 1] }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="glow-orb"
                    style={{ width: '300px', height: '300px', background: 'radial-gradient(circle, #8B4513 0%, transparent 70%)', top: '40%', left: '20%', opacity: 0.1 }}
                />
            </div>
            <Hero />
            <ProductGrid onOpen={setSelectedProduct} />
            <TrustBanner />
            <FinalCTA />

            <AnimatePresence>
                {selectedProduct && (
                    <ProductModal
                        product={selectedProduct}
                        onClose={() => setSelectedProduct(null)}
                    />
                )}
            </AnimatePresence>
        </div>
    );
};

export default App;
