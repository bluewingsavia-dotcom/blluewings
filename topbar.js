
class CustomTopbar extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          background: #0b1220;
          color: white;
          padding: 12px 0;
          font-size: 14px;
        }
        .contact-item a {
          color: white;
          text-decoration: none;
        }
        .contact-item a:hover {
          text-decoration: underline;
        }
        .contact-item i {
          color: white;
        }
.container {
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0 20px;
        }
        .contact-info {
          display: flex;
          gap: 20px;
        }
        .contact-item {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .contact-item i {
          color: var(--brand-blue);
        }
      </style>
      <div class="container">
        <div class="contact-info">
          <div class="contact-item">
            <i class="fas fa-map-marker-alt"></i>
            <span>Camden, SC</span>
          </div>
          <div class="contact-item">
            <i class="fas fa-phone"></i>
            <a href="tel:+18005551234">(800) 555-1234</a>
          </div>
          <div class="contact-item">
            <i class="fas fa-envelope"></i>
            <a href="mailto:fly@bluewings.com">fly@bluewings.com</a>
          </div>
        </div>
        <div class="contact-item">
          <i class="fas fa-clock"></i>
          <span>Mon-Fri: 8AM-6PM</span>
        </div>
      </div>
`;
  }
}
customElements.define('custom-topbar', CustomTopbar);