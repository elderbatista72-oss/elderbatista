"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="home-screen">
      <div className="home-card">
        <div className="home-title-container">
          <motion.h1
            initial={{ scale: 0.8, rotate: -5 }}
            animate={{ scale: 1, rotate: -3 }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
            className="title-main"
          >
            LETRICA
          </motion.h1>
        </div>
        
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="home-subtitle"
        >
          Aprenda Brincando!
        </motion.p>
        
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="home-divider"
        />

        <div className="home-buttons">
          <Link href="/alfabeto" className="home-link">
            <motion.button
              whileHover={{ scale: 1.03, x: 5 }}
              whileTap={{ scale: 0.98 }}
              className="btn-ludic btn-ludic-primary home-button"
            >
              <span className="home-button-icon">🔤</span>
              <span>Alfabeto</span>
            </motion.button>
          </Link>

          <Link href="/play" className="home-link">
            <motion.button
              whileHover={{ scale: 1.03, x: 5 }}
              whileTap={{ scale: 0.98 }}
              className="btn-ludic btn-ludic-success home-button"
            >
              <span className="home-button-icon">📝</span>
              <span>Formar Palavras</span>
            </motion.button>
          </Link>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="home-footer"
        >
          <p className="home-footer-text">Toque e comece a aprender!</p>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="home-decorations"
      >
        <motion.span animate={{ y: [0, -5, 0] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }} className="home-decoration">⭐</motion.span>
        <motion.span animate={{ y: [0, -8, 0] }} transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 0.3 }} className="home-decoration">🎈</motion.span>
        <motion.span animate={{ y: [0, -6, 0] }} transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut", delay: 0.6 }} className="home-decoration">⭐</motion.span>
      </motion.div>
    </div>
  );
}
