// React component for EnosiOdi.com single page
// Goal: replicate the black, slightly textured film-grain background of the image, not stretch the image itself.
// Header: "EnosiOdi.com" should appear just above the image.
import React from "react";

const styles = `
  :root {
    color: #fff;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  }
  * { box-sizing: border-box; }
  body, #root { 
    margin: 0; 
    min-height: 100vh;
    background: #000;
  }
  .app {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    position: relative;
    overflow: hidden;
    background-image: url("https://cdn.midjourney.com/cce1a9ae-656a-4899-a529-332f35aac2e8/0_0.png");
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    background-attachment: fixed;
  }
  .content {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 1.5rem;
    position: relative;
    z-index: 1;
    text-align: center;
  }
  .site-header {
    letter-spacing: 0.12em;
    font-size: 0.9rem;
    font-weight: 500;
    margin-bottom: 0.5rem;
  }
  .image-wrapper { 
    position: relative; 
    display: inline-block; 
  }
  .cd-link { display: inline-block; transition: transform 0.12s ease-out, filter 0.12s ease-out; }
  .cd-link img { display: block; width: min(56vw, 420px); height: auto; position: relative; z-index: 1; background: transparent; border-radius: 50%; object-fit: cover; aspect-ratio: 1 / 1; }
  .cd-link:focus-visible { outline: 2px solid rgba(255,255,255,0.4); outline-offset: 6px; }
  .cd-link:hover { transform: scale(1.02); }
  @media (max-width: 520px) {
    .site-header { font-size: 0.8rem; }
    .cd-link img { width: min(74vw, 400px); }
  }
`;

function StyleInjector() {
  React.useEffect(() => {
    const styleTag = document.createElement("style");
    styleTag.textContent = styles;
    document.head.appendChild(styleTag);
    return () => {
      document.head.removeChild(styleTag);
    };
  }, []);
  return null;
}

function App() {
  return (
    <div className="app">
      <StyleInjector />
      <main className="content">
        <header className="site-header">EnosiOdi.com</header>
        <div className="image-wrapper">
          <a
            className="cd-link"
            href="https://www.youtube.com/@ConnorEnosi"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit Connor Enosi YouTube channel"
          >
            <img
              src="/cd-image.png"
              alt="Broken CD"
              loading="eager"
            />
          </a>
        </div>
      </main>
    </div>
  );
}

export default App;
