class AircraftCard extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          perspective: 1000px;
        }
        .card {
          background: white;
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.1);
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          transform-style: preserve-3d;
        }
        .card:hover {
          transform: translateY(-10px) scale(1.02);
          box-shadow: 0 35px 60px -15px rgba(0, 0, 0, 0.2);
        }
        .card-image {
          height: 240px;
          background-size: cover;
          background-position: center;
        }
        .card-content {
          padding: 24px;
        }
        .specs {
          display: none;
          margin-top: 16px;
        }
        .card:hover .specs {
          display: block;
          animation: fadeIn 0.3s ease-out;
        }
      </style>
      <div class="card">
        <div class="card-image" style="background-image: url('${this.getAttribute('image')}')"></div>
        <div class="card-content">
          <h3>${this.getAttribute('model')}</h3>
          <div class="specs">
            <p>HP: ${this.getAttribute('hp')}</p>
            <p>Range: ${this.getAttribute('range')}</p>
            <p>Registration: ${this.getAttribute('registration')}</p>
          </div>
        </div>
      </div>
    `;
  }
}
customElements.define('aircraft-card', AircraftCard);