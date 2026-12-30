import React from 'react';
import { content } from '../../data/content';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="footer-watermark" aria-hidden="true">
        {content.profile.fullName.toUpperCase()}
      </div>
      <div className="container footer-bottom-bar">
        <p>
          © {new Date().getFullYear()} {content.profile.fullName} • Built with
          React + Canvas
        </p>
        <a href="#top" className="back-to-top">
          BACK TO TOP ↑
        </a>
      </div>
    </footer>
  );
};

export default Footer;
