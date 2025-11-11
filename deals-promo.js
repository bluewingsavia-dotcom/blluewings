class DealsPromo extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          margin: 2rem 0;
        }
        .deals-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 1.5rem;
        }
        .deal-card {
          background: white;
          border-radius: 0.5rem;
          overflow: hidden;
          box-shadow: 0 4px 6px rgba(0,0,0,0.1);
          transition: transform 0.2s ease;
        }
        .deal-card:hover {
          transform: translateY(-4px);
        }
        .deal-badge {
          background: #3b82f6;
          color: white;
          padding: 0.25rem 0.5rem;
          border-radius: 999px;
          font-size: 0.75rem;
          font-weight: 600;
          display: inline-block;
          margin-right: 0.5rem;
        }
        .deal-header {
          padding: 1.5rem;
          border-bottom: 1px solid #e5e7eb;
        }
        .deal-title {
          font-size: 1.25rem;
          font-weight: 600;
          margin: 0 0 0.5rem 0;
        }
        .deal-body {
          padding: 1.5rem;
        }
        .deal-footer {
          padding: 0 1.5rem 1.5rem;
          font-size: 0.875rem;
          color: #6b7280;
        }
      </style>
      <div class="deals-grid">
        <div class="deal-card">
          <div class="deal-header">
            <h3 class="deal-title">Weekday Training Special</h3>
          </div>
          <div class="deal-body">
            <span class="deal-badge">10% Off</span>
            <p>Save on flight training every Tuesday-Thursday after 2 PM.</p>
          </div>
          <div class="deal-footer">
            Expires: Dec 31, 2023 • Use code: WEEKDAY10
          </div>
        </div>
        <div class="deal-card">
          <div class="deal-header">
            <h3 class="deal-title">Student Pilot Pack</h3>
          </div>
          <div class="deal-body">
            <span class="deal-badge">Bonus Time</span>
            <p>Buy 5 hours of instruction, get 30 minutes free.</p>
          </div>
          <div class="deal-footer">
            New students only • No expiration
          </div>
        </div>
        <div class="deal-card">
          <div class="deal-header">
            <h3 class="deal-title">$100 Hamburger Run</h3>
          </div>
          <div class="deal-body">
            <span class="deal-badge">Fixed Price</span>
            <p>Fly to KHYW or KFDW for lunch at a set rate.</p>
          </div>
          <div class="deal-footer">
            Weekends only • Fuel included
          </div>
        </div>
      </div>
    `;
  }
}

customElements.define('deals-promo', DealsPromo);