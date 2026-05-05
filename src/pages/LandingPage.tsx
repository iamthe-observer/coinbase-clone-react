import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import './LandingPage.css';

export const LandingPage = () => {
  const navigate = useNavigate();
  const [email, setEmail] = React.useState('');

  const handleSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/register', { state: { email } });
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <div className="landing-page">
      {/* 1. Hero Section */}
      <section className="hero-section">
        <div className="container hero-container">
          <motion.div 
            className="hero-image-container"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0, transition: { duration: 0.8, delay: 0.2 } }}
          >
            <img src="/hero-phone.png" alt="Coinbase App on Phone" className="hero-phone-img" />
          </motion.div>
          <motion.div 
            className="hero-content"
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
          >
            <h1>The future of finance is here.</h1>
            <p>Start your journey today. Sign up to get started.</p>
            <form onSubmit={handleSignUp} className="hero-form">
              <input 
                type="email" 
                placeholder="Email address" 
                className="input-field hero-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit" className="btn-primary">Sign up</button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* 2. Trade Section */}
      <section className="trade-section">
        <div className="container">
          <motion.div 
            className="trade-card"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
          >
            <div className="trade-visual">
              {/* Abstract ring visual mockup */}
              <div className="abstract-ring">
                <span className="ring-item" style={{top: '10%', left: '20%'}}>BTC</span>
                <span className="ring-item" style={{top: '30%', left: '80%'}}>ETH</span>
                <span className="ring-item" style={{top: '80%', left: '40%'}}>SOL</span>
                <span className="ring-item" style={{top: '50%', left: '10%'}}>DOGE</span>
              </div>
            </div>
            <div className="trade-content">
              <h2>Trade stock and metal perps, get paid</h2>
              <p>Trade crypto, stock, and metal perpetual futures with up to 10x leverage and get paid daily in USDC.</p>
              <button className="btn-white">Learn more</button>
            </div>
          </motion.div>
        </div>
      </section>
      
      {/* 3. Explore Section */}
      <section className="explore-section">
        <div className="container explore-container">
          <motion.div 
            className="explore-content"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
          >
            <h2>Explore crypto like Bitcoin, Ethereum, and Dogecoin.</h2>
            <p>Simply and securely buy, sell, and manage hundreds of cryptocurrencies.</p>
            <button className="btn-outline">See more assets</button>
          </motion.div>
          <motion.div 
            className="explore-assets"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
          >
            <div className="assets-table-mock">
              <div className="asset-header">
                <span>Name</span>
                <span>Price</span>
                <span>Change</span>
              </div>
              <div className="asset-row">
                <span className="asset-name"><span className="coin-icon btc"></span> Bitcoin</span>
                <span className="price">$64,000.00</span>
                <span className="change positive">+2.4%</span>
              </div>
              <div className="asset-row">
                <span className="asset-name"><span className="coin-icon eth"></span> Ethereum</span>
                <span className="price">$3,400.00</span>
                <span className="change negative">-1.2%</span>
              </div>
              <div className="asset-row">
                <span className="asset-name"><span className="coin-icon usdt"></span> Tether</span>
                <span className="price">$1.00</span>
                <span className="change positive">+0.01%</span>
              </div>
              <div className="asset-row">
                <span className="asset-name"><span className="coin-icon xrp"></span> XRP</span>
                <span className="price">$0.58</span>
                <span className="change positive">+5.2%</span>
              </div>
              <div className="asset-row">
                <span className="asset-name"><span className="coin-icon bnb"></span> BNB</span>
                <span className="price">$580.20</span>
                <span className="change negative">-0.4%</span>
              </div>
              <div className="asset-row">
                <span className="asset-name"><span className="coin-icon usdc"></span> USDC</span>
                <span className="price">$1.00</span>
                <span className="change positive">+0.00%</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 4. Advanced Trader Section */}
      <section className="advanced-section">
        <div className="container advanced-container">
          <motion.div 
            className="advanced-visual"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
          >
            <div className="tablet-mockup">
              <div className="tablet-screen">
                 {/* Chart lines mockup */}
                 <div className="advanced-chart-line red"></div>
                 <div className="advanced-chart-line green"></div>
              </div>
            </div>
          </motion.div>
          <motion.div 
            className="advanced-content"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
          >
            <h2>Powerful tools, designed for the advanced trader.</h2>
            <p>Access advanced charting, deep liquidity, and a powerful matching engine for optimal execution.</p>
            <button className="btn-primary">Start trading</button>
          </motion.div>
        </div>
      </section>

      {/* 5. Features Grid */}
      <section className="features-grid-section">
        <div className="container grid-container">
          <motion.div 
            className="feature-card large"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
          >
            <div className="feature-text">
              <span className="feature-badge">COINBASE ONE</span>
              <h2>Zero trading fees, more rewards</h2>
              <p>Maximize your crypto with zero trading fees, boosted staking yields, and more.</p>
              <button className="btn-primary">Try it free</button>
            </div>
            <div className="feature-image">
               <div className="mock-badge">C</div>
            </div>
          </motion.div>

          <motion.div 
            className="feature-card small gray-box"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
          >
            {/* Empty space as per design */}
          </motion.div>

          <motion.div 
            className="feature-card small gray-box"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
          >
            {/* Empty space as per design */}
          </motion.div>

          <motion.div 
            className="feature-card large"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
          >
            <div className="feature-text">
              <span className="feature-badge">BASE APP</span>
              <h2>Countless ways to earn crypto with the Base App.</h2>
              <p>Explore decentralized apps, NFTs, and more with low fees and high security.</p>
              <button className="btn-primary">Learn more</button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 6. Learn Section */}
      <section className="learn-section">
        <div className="container">
          <motion.div 
            className="learn-header"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
          >
            <div className="learn-title-block">
              <h2>New to crypto? Learn some crypto basics</h2>
              <p>Everything you need to know about crypto, straight from the experts.</p>
            </div>
            <button className="btn-primary">Read more</button>
          </motion.div>
          <div className="article-grid">
            {[
              { title: "What is crypto?", subtitle: "A beginner's guide to understanding cryptocurrency." },
              { title: "How to buy Bitcoin", subtitle: "Learn the steps to purchase your first Bitcoin securely." },
              { title: "What is Ethereum?", subtitle: "Discover the world's leading smart contract platform." }
            ].map((article, i) => (
              <motion.div 
                key={i}
                className="article-card"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={{
                  hidden: { opacity: 0, y: 40 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.1 } }
                }}
              >
                <div className="article-image-placeholder"></div>
                <h3>{article.title}</h3>
                <p>{article.subtitle}</p>
                <div className="read-more-link">Read article <ChevronRight size={16} /></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CTA Section */}
      <section className="cta-section">
        <div className="container cta-container">
          <motion.div 
            className="cta-content"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
          >
            <h2>Take control of your money</h2>
            <p>Join over 100 million people who trust Coinbase.</p>
            <form onSubmit={handleSignUp} className="hero-form">
              <input 
                type="email" 
                placeholder="Email address" 
                className="input-field hero-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit" className="btn-primary">Sign up</button>
            </form>
          </motion.div>
          <motion.div 
            className="cta-visual"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
          >
            <div className="coin-cluster">
               <div className="cluster-coin c-btc"></div>
               <div className="cluster-coin c-eth"></div>
               <div className="cluster-coin c-doge"></div>
               <div className="cluster-coin c-cb"></div>
               <div className="cluster-coin c-algo"></div>
               <div className="cluster-coin c-yellow"></div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 8. Footer */}
      <footer className="footer-section">
        <div className="container">
          <div className="footer-top">
             <div className="footer-brand">
               <h3>coinbase</h3>
             </div>
             <div className="footer-links-grid">
                <div className="footer-column">
                  <h4>Product</h4>
                  <a href="#">Buy/Sell</a>
                  <a href="#">Earn</a>
                  <a href="#">Card</a>
                  <a href="#">Wallet</a>
                </div>
                <div className="footer-column">
                  <h4>Business</h4>
                  <a href="#">Institutional</a>
                  <a href="#">Prime</a>
                  <a href="#">Commerce</a>
                </div>
                <div className="footer-column">
                  <h4>Developer</h4>
                  <a href="#">Cloud</a>
                  <a href="#">Wallet SDK</a>
                  <a href="#">Node</a>
                </div>
                <div className="footer-column">
                  <h4>Company</h4>
                  <a href="#">About</a>
                  <a href="#">Careers</a>
                  <a href="#">Affiliates</a>
                </div>
             </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2026 Coinbase</p>
          </div>
        </div>
      </footer>
    </div>
  );
};
