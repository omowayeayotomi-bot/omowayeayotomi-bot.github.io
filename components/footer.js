class CustomFooter extends HTMLElement {
    connectedCallback() {
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.innerHTML = `
            <style>
                :host {
                    display: block;
                    background-color: #1e293b;
                    color: #f8fafc;
                    padding: 4rem 2rem;
                }
                
                .footer-container {
                    max-width: 1200px;
                    margin: 0 auto;
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
                    gap: 3rem;
                }
                
                .footer-logo {
                    font-size: 1.5rem;
                    font-weight: 700;
                    color: #ffffff;
                    margin-bottom: 1.5rem;
                    display: flex;
                    align-items: center;
                }
                
                .footer-logo-icon {
                    margin-right: 0.5rem;
                }
                
                .footer-about {
                    margin-bottom: 1.5rem;
                    color: #94a3b8;
                    line-height: 1.6;
                }
                
                .social-links {
                    display: flex;
                    gap: 1rem;
                }
                
                .social-link {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    width: 40px;
                    height: 40px;
                    border-radius: 50%;
                    background-color: #334155;
                    color: #ffffff;
                    transition: all 0.3s ease;
                }
                
                .social-link:hover {
                    background-color: #6366f1;
                    transform: translateY(-3px);
                }
                
                .footer-heading {
                    font-size: 1.25rem;
                    font-weight: 600;
                    margin-bottom: 1.5rem;
                    color: #ffffff;
                }
                
                .footer-links {
                    display: flex;
                    flex-direction: column;
                    gap: 1rem;
                }
                
                .footer-link {
                    color: #94a3b8;
                    text-decoration: none;
                    transition: color 0.3s ease;
                }
                
                .footer-link:hover {
                    color: #6366f1;
                }
                
                .footer-bottom {
                    max-width: 1200px;
                    margin: 4rem auto 0;
                    padding-top: 2rem;
                    border-top: 1px solid #334155;
                    text-align: center;
                    color: #94a3b8;
                }
                
                @media (max-width: 768px) {
                    .footer-container {
                        grid-template-columns: 1fr;
                    }
                }
            </style>
            <div class="footer-container">
                <div>
                    <div class="footer-logo">
                        <i data-feather="code" class="footer-logo-icon"></i>
                        Ayotomi
                    </div>
                    <p class="footer-about">
                        A passionate Sofware Engineering student creating digital solutions and exploring the frontiers of technology.
                    </p>
                    <div class="social-links">
                        <a href="#" class="social-link">
                            <i data-feather="github"></i>
                        </a>
                        <a href="#" class="social-link">
                            <i data-feather="linkedin"></i>
                        </a>
                        <a href="#" class="social-link">
                            <i data-feather="twitter"></i>
                        </a>
                        <a href="#" class="social-link">
                            <i data-feather="mail"></i>
                        </a>
                    </div>
                </div>
                
                <div>
                    <h3 class="footer-heading">Quick Links</h3>
                    <div class="footer-links">
                        <a href="#about" class="footer-link">About Me</a>
                        <a href="#projects" class="footer-link">Projects</a>
                    </div>
                </div>
                
                <div>
                    <h3 class="footer-heading">Tech Stack</h3>
                    <div class="footer-links">
                        <a href="#" class="footer-link">JavaScript</a>
                        <a href="#" class="footer-link">Python</a>
                        <a href="#" class="footer-link">React</a>
                        <a href="#" class="footer-link">Node.js</a>
                        <a href="#" class="footer-link">TensorFlow</a>
                    </div>
                </div>
            </div>
            
            <div class="footer-bottom">
                <p>&copy; ${new Date().getFullYear()} Omowaye Ayotomi. All rights reserved.</p>
            </div>
        `;
        
        // Initialize feather icons
        const featherScript = document.createElement('script');
        featherScript.src = 'https://cdn.jsdelivr.net/npm/feather-icons/dist/feather.min.js';
        this.shadowRoot.appendChild(featherScript);
        
        featherScript.onload = () => {
            feather.replace();
        };
    }
}

customElements.define('custom-footer', CustomFooter);