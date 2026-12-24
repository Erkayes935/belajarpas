function Welcome({ onStart }) {
  return (
    <section className="welcome">
      <p className="welcome-label">BELAJARPAS</p>

      <div className="welcome-orbit" aria-hidden="true">
        <svg viewBox="0 0 1000 500" role="presentation">
          {/* Three open paths with deliberate intersections */}
          <path
            id="learning-path-visual"
            className="welcome-path path-visual"
            d="M55 125 L260 190 L410 92 L555 170 L700 82"
          />
          <path
            id="learning-path-auditory"
            className="welcome-path path-auditory"
            d="M145 365 L260 190 L420 330 L700 200 L865 355"
          />
          <path
            id="learning-path-kinesthetic"
            className="welcome-path path-kinesthetic"
            d="M950 105 L700 200 L570 82 L420 330 L285 405"
          />

          {/* Moving nodes follow their own paths */}
          <circle className="welcome-node node-visual" r="7">
            <animateMotion dur="8s" repeatCount="indefinite">
              <mpath href="#learning-path-visual" />
            </animateMotion>
          </circle>
          <circle className="welcome-node node-auditory" r="7">
            <animateMotion dur="9s" repeatCount="indefinite">
              <mpath href="#learning-path-auditory" />
            </animateMotion>
          </circle>
          <circle className="welcome-node node-kinesthetic" r="7">
            <animateMotion dur="10s" repeatCount="indefinite">
              <mpath href="#learning-path-kinesthetic" />
            </animateMotion>
          </circle>
        </svg>
      </div>

      <div className="welcome-content">
        <h1>Kenali Cara Belajarmu!</h1>

        <p className="welcome-description">
          Temukan cara belajar yang <span className="highlight">pas</span> dan
          coba pendekatan baru dalam belajar!
        </p>

        <button type="button" onClick={onStart}>
          Mulai Kuis
        </button>
      </div>
    </section>
  );
}

export default Welcome;
