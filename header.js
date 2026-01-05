(function () {
    // Inject CSS
    const style = document.createElement("style");
    style.textContent = `
    .resume-header {
      background-color: #1e293b;
      color: #f1f5f9;
      padding: 30px 20px;
      font-family: 'Segoe UI', sans-serif;
      border-bottom: 4px solid #0ea5e9;
    }
    .header-container {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      max-width: 1000px;
      margin: 0 auto;
    }
    .developer-info h1 {
      margin: 0;
      font-size: 2em;
      color: #38bdf8;
    }
    .developer-info p {
      margin: 5px 0 0;
      font-size: 1.1em;
    }
    .contact-info {
      text-align: right;
      font-size: 0.95em;
    }
    .contact-info p {
      margin: 4px 0;
    }
    .contact-info a {
      color: #a5f3fc;
      text-decoration: none;
    }
    .contact-info a:hover {
      text-decoration: underline;
    }
    .nav-bar {
      background-color: #0f172a;
      padding: 7px 0 11px 0;
      margin-top: 15px;
    }
    .nav-bar ul {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      list-style: none;
      margin: 0;
      padding: 0;
    }
    .nav-bar li {
      margin: 0 15px;
    }
    .nav-bar a {
      color: #f1f5f9;
      text-decoration: none;
      font-weight: 500;
      padding: 10px 6px;
      border-radius: 6px;
      transition: background 0.2s;
      font-size: 14px
    }
    .nav-bar a:hover {
      background-color: #1e293b;
      color: #38bdf8;
    }
    @media (max-width: 768px) {
      .header-container {
        flex-direction: column;
        align-items: flex-start;
      }
      .contact-info {
        text-align: left;
        margin-top: 15px;
      }
      .nav-bar ul {
        flex-direction: column;
        align-items: flex-start;
        padding-left: 20px;
      }
      .nav-bar li {
        margin: 5px 0;
      }
    }
  `;
    document.head.appendChild(style);

    // Inject HTML
    const headerHTML = `
    <header class="resume-header">
      <div class="header-container">
        <div class="developer-info">
          <h1>👨‍💻 Flutter Developer Resume</h1>
          <p>Crafting cross-platform apps with Flutter, Dart & love.</p>
        </div>
        <div class="contact-info">
          <p><strong>Email:</strong> aaaymecompany@gmail.com </p>
          <p><strong>GitHub:</strong> <a href="https://github.com/generalBenmalek" target="_blank">github.com/generalBenmalek</a></p>
          <p><strong>LinkedIn:</strong> <a href="https://linkedin.com/in/aaaymepro" target="_blank">linkedin.com/in/aaaymepro</a></p>
        </div>
      </div>
      <nav class="nav-bar">
        <ul>
          <li><a href="./index.html">Home</a></li>
          <li><a href="./widgets.html">Widgets</a></li>
          <li><a href="./layout.html">Layout</a></li>
          <li><a href="./api.html">API</a></li>
          <li><a href="./animations.html">Animations</a></li>
          <li><a href="./state_management.html">State Management</a></li>
          <li><a href="./navigation.html">Navigation</a></li>
          <li><a href="./forms.html">Forms</a></li>
          <li><a href="./database.html">Database</a></li>
          <li><a href="./testing_in_flutter.html">Testing</a></li>
          <li><a href="./development.html">Deployment</a></li>
          <li><a href="./performance.html">Performance</a></li>
          <li><a href="./customWidgets.html">Custom Widgets</a></li>
          <li><a href="./packages.html">Packages</a></li>
        </ul>

      </nav>
    </header>
  `;

    document.body.insertAdjacentHTML("afterbegin", headerHTML);
})();
