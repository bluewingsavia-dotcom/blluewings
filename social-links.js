class SocialLinks extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
        }
        .social-container {
          display: flex;
          gap: 1rem;
          justify-content: center;
        }
        .social-link {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 2.5rem;
          height: 2.5rem;
          border-radius: 50%;
          background: rgba(255,255,255,0.1);
          color: white;
          transition: all 0.3s ease;
        }
        .social-link:hover {
          background: rgba(255,255,255,0.2);
          transform: translateY(-2px);
        }
        .social-icon {
          width: 1.25rem;
          height: 1.25rem;
        }
      </style>
      <div class="social-container">
        <a href="https://facebook.com/bluewingsaviation" class="social-link" target="_blank" rel="noopener">
          <i class="fab fa-facebook-f social-icon"></i>
        </a>
        <a href="https://instagram.com/bluewingsaviation" class="social-link" target="_blank" rel="noopener">
          <i class="fab fa-instagram social-icon"></i>
        </a>
        <a href="https://youtube.com/bluewingsaviation" class="social-link" target="_blank" rel="noopener">
          <i class="fab fa-youtube social-icon"></i>
        </a>
        <a href="https://twitter.com/bluewingsaviate" class="social-link" target="_blank" rel="noopener">
          <i class="fab fa-twitter social-icon"></i>
        </a>
      </div>
    `;
  }
}

customElements.define('social-links', SocialLinks);