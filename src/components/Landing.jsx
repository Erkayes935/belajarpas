function Landing({ onStart }) {
  return (
    <main className="landing-page">
      <nav className="landing-nav">
        <div className="landing-logo">BelajarPas.</div>
      </nav>

      <section className="landing-hero">
        <div className="hero-side-decor hero-side-left" aria-hidden="true" />
        <div className="hero-side-decor hero-side-right" aria-hidden="true" />
        <div className="hero-visual" aria-hidden="true">
          <svg
            className="hero-orbit"
            viewBox="0 0 600 500"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <radialGradient id="orbitCore">
                <stop offset="0%" stopColor="#DDAE91" />
                <stop offset="100%" stopColor="#B66D50" />
              </radialGradient>
            </defs>

            {/* Lingkaran latar */}
            <circle cx="300" cy="250" r="205" fill="#DDB49B" opacity="0.12" />

            {/* Tiga lintasan orbit */}
            <path
              id="pathOne"
              d="M 431.6 167.8
       C 466 200.8 428.5 263 348 306
       C 267.5 349 174 356.5 140 323
       C 106 290 143.5 228 224 185
       C 304.5 142 397.5 134.5 431.6 167.8 Z"
              fill="none"
              stroke="#B66D50"
              strokeWidth="0.25"
              opacity="0.9"
            />

            <path
              id="pathTwo"
              d="M 428 325
       C 393 359 300 346 223 292
       C 146 238 119 174 154 140
       C 189 106 282 119 359 173
       C 436 227 463 291 428 325 Z"
              fill="none"
              stroke="#B66D50"
              strokeWidth="0.25"
              opacity="0.9"
            />

            <path
              id="pathThree"
              d="M 300 95
       C 385 95 430 165 430 250
       C 430 335 385 405 300 405
       C 215 405 170 335 170 250
       C 170 165 215 95 300 95 Z"
              fill="none"
              stroke="#B66D50"
              strokeWidth="0.25"
              opacity="0.9"
            />

            {/* Bola pusat */}
            <g className="core-bounce">
              <circle
                cx="300"
                cy="250"
                r="42"
                fill="url(#orbitCore)"
                opacity="0.38"
              />
            </g>

            {/* Dua bola pada orbit pertama */}
            <circle r="13" fill="#49372F" opacity="0.55">
              <animateMotion dur="18s" begin="-3s" repeatCount="indefinite">
                <mpath href="#pathOne" />
              </animateMotion>
            </circle>

            <circle r="10" fill="#DDB49B" opacity="0.8">
              <animateMotion dur="18s" begin="-12s" repeatCount="indefinite">
                <mpath href="#pathOne" />
              </animateMotion>
            </circle>

            {/* Dua bola pada orbit kedua */}
            <circle r="15" fill="#B66D50" opacity="0.55">
              <animateMotion dur="22s" begin="-5s" repeatCount="indefinite">
                <mpath href="#pathTwo" />
              </animateMotion>
            </circle>

            <circle r="10" fill="#49372F" opacity="0.4">
              <animateMotion dur="22s" begin="-16s" repeatCount="indefinite">
                <mpath href="#pathTwo" />
              </animateMotion>
            </circle>

            {/* Dua bola pada orbit ketiga */}
            <circle r="12" fill="#DDB49B" opacity="0.85">
              <animateMotion dur="26s" begin="-8s" repeatCount="indefinite">
                <mpath href="#pathThree" />
              </animateMotion>
            </circle>

            <circle r="9" fill="#B66D50" opacity="0.6">
              <animateMotion dur="26s" begin="-21s" repeatCount="indefinite">
                <mpath href="#pathThree" />
              </animateMotion>
            </circle>

            {/* Tiga titik dekoratif dengan animasi pulse */}
            <circle cx="150" cy="160" r="5" fill="#B66D50">
              <animate
                attributeName="opacity"
                values="0.25;0.65;0.25"
                dur="3s"
                repeatCount="indefinite"
              />
            </circle>

            <circle cx="455" cy="330" r="5" fill="#B66D50">
              <animate
                attributeName="opacity"
                values="0.6;0.2;0.6"
                dur="4s"
                repeatCount="indefinite"
              />
            </circle>

            <circle cx="270" cy="430" r="5" fill="#B66D50">
              <animate
                attributeName="opacity"
                values="0.3;0.7;0.3"
                dur="3.5s"
                repeatCount="indefinite"
              />
            </circle>
          </svg>
        </div>

        <div className="hero-content">
          <p className="landing-eyebrow">KENALI CARA BELAJARMU</p>

          <h1>
            Belajar dimulai dari
            <br />
            <span>mengenali dirimu.</span>
          </h1>

          <p className="landing-description">
            Setiap orang punya cara belajar yang berbeda. Temukan cara belajar
            yang pas untukmu dan coba pendekatan baru dalam belajar!
          </p>

          <button onClick={onStart}>Mulai Kuis</button>

          <p className="landing-note">Untuk pelajar SMA dan mahasiswa</p>
        </div>
      </section>

      <section id="tentang" className="landing-intro">
        <svg className="section-wave section-wave-top" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 42 C170 4 260 8 420 40 S700 82 860 42 S1160 4 1300 28 S1400 52 1440 42 V90 H0 Z" />
        </svg>
        <div className="landing-intro-inner">
          <div className="landing-about-copy">
            <p className="section-eyebrow">TENTANG BELAJARPAS</p>
            <h2>Sudahkah kamu menemukan cara belajar yang pas?</h2>
            <p>
              Terkadang, cara belajar yang biasa kita lakukan belum tentu
              menjadi cara yang paling membantu. Yuk, kenali cara belajarmu
              melalui kuis sederhana dari BelajarPas!
            </p>
            <span className="about-accent" aria-hidden="true" />
          </div>

          <div className="learning-illustration" aria-hidden="true">
            <div className="learning-blob blob-visual">
              <svg viewBox="0 0 64 64">
                <rect x="9" y="13" width="46" height="34" rx="4" />
                <circle cx="23" cy="25" r="4" />
                <path d="m13 42 12-11 8 7 7-8 11 12" />
              </svg>
            </div>
            <div className="learning-blob blob-auditory">
              <svg viewBox="0 0 64 64">
                <path d="M12 35v-7a20 20 0 0 1 40 0v7" />
                <rect x="10" y="32" width="9" height="17" rx="4" />
                <rect x="45" y="32" width="9" height="17" rx="4" />
                <path d="M22 39h5l4-8 6 17 4-9h4" />
              </svg>
            </div>
            <div className="learning-blob blob-kinesthetic">
              <svg viewBox="0 0 64 64">
                <path d="M23 32V15a4 4 0 0 1 8 0v14-18a4 4 0 0 1 8 0v19-13a4 4 0 0 1 8 0v17-8a4 4 0 0 1 8 0v14c0 10-7 17-17 17h-4c-7 0-11-4-15-10l-7-10a4 4 0 0 1 6-5l5 6" />
              </svg>
            </div>
            <span className="illustration-spark spark-one" />
            <span className="illustration-spark spark-two" />
          </div>
        </div>

        <div className="landing-benefits">
          <h2>Setiap cara belajar punya keunikannya sendiri.</h2>
          <div className="learning-styles">
            <article className="style-card">
              <span className="style-icon" aria-hidden="true">
                <svg viewBox="0 0 64 64">
                  <rect x="10" y="13" width="44" height="38" rx="4" />
                  <circle cx="24" cy="26" r="5" />
                  <path d="m14 45 13-12 8 8 7-7 9 11" />
                </svg>
              </span>
              <div>
                <h3>Visual</h3>
                <p>
                  Belajar dengan melihat gambar, warna, diagram, dan ilustrasi.
                </p>
              </div>
            </article>
            <article className="style-card">
              <span className="style-icon" aria-hidden="true">
                <svg viewBox="0 0 64 64">
                  <path d="M12 35v-7a20 20 0 0 1 40 0v7" />
                  <rect x="10" y="32" width="9" height="17" rx="4" />
                  <rect x="45" y="32" width="9" height="17" rx="4" />
                  <path d="M22 39h5l4-8 6 17 4-9h4" />
                </svg>
              </span>
              <div>
                <h3>Auditori</h3>
                <p>
                  Belajar dengan mendengarkan penjelasan, suara, dan berdiskusi.
                </p>
              </div>
            </article>
            <article className="style-card">
              <span className="style-icon" aria-hidden="true">
                <svg viewBox="0 0 64 64">
                  <path d="M23 32V15a4 4 0 0 1 8 0v14-18a4 4 0 0 1 8 0v19-13a4 4 0 0 1 8 0v17-8a4 4 0 0 1 8 0v14c0 10-7 17-17 17h-4c-7 0-11-4-15-10l-7-10a4 4 0 0 1 6-5l5 6" />
                </svg>
              </span>
              <div>
                <h3>Kinestetik</h3>
                <p>
                  Belajar dengan mencoba, bergerak, dan mempraktikkan sesuatu
                  secara langsung.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="landing-how">
        <svg className="section-wave section-wave-top" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 48 C160 8 250 10 410 38 S700 78 860 42 S1120 4 1280 32 S1390 54 1440 40 V90 H0 Z" />
        </svg>
        <div className="how-inner">
          <p className="section-eyebrow">MUDAH DIMULAI</p>
          <h2>Mulai dengan tiga langkah sederhana.</h2>
          <div className="steps">
            <article className="step-item">
              <span className="step-number">01</span>
              <span className="step-icon" aria-hidden="true">
                <svg viewBox="0 0 64 64">
                  <rect x="15" y="12" width="34" height="43" rx="4" />
                  <path d="M25 12a7 7 0 0 1 14 0v5H25zM23 29l4 4 8-9M23 43l4 4 8-9" />
                </svg>
              </span>
              <div>
                <h3>Jawab Kuis</h3>
                <p>Jawab pertanyaan seputar kebiasaanmu saat belajar.</p>
              </div>
            </article>
            <span className="step-connector" aria-hidden="true">
              <svg viewBox="0 0 130 42">
                <path d="M3 28 C35 2 78 2 113 22" />
                <path d="m103 13 11 9-13 2" />
              </svg>
            </span>
            <article className="step-item">
              <span className="step-number">02</span>
              <span className="step-icon" aria-hidden="true">
                <svg viewBox="0 0 64 64">
                  <path d="M12 52h42M17 49V34h9v15M30 49V23h9v26M43 49V12h9v37" />
                </svg>
              </span>
              <div>
                <h3>Lihat Hasil</h3>
                <p>Kenali cara belajar yang paling menggambarkan dirimu.</p>
              </div>
            </article>
            <span className="step-connector" aria-hidden="true">
              <svg viewBox="0 0 130 42">
                <path d="M3 28 C35 2 78 2 113 22" />
                <path d="m103 13 11 9-13 2" />
              </svg>
            </span>
            <article className="step-item">
              <span className="step-number">03</span>
              <span className="step-icon" aria-hidden="true">
                <svg viewBox="0 0 64 64">
                  <path d="M22 39a17 17 0 1 1 20 0c-3 2-4 5-4 8H26c0-3-1-6-4-8zM26 53h12M28 58h8M32 3v6M8 17l5 3M56 17l-5 3" />
                </svg>
              </span>
              <div>
                <h3>Temukan Tips</h3>
                <p>Dapatkan tips belajar yang bisa kamu coba sehari-hari.</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="landing-cta">
        <svg className="section-wave section-wave-top" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 46 C150 4 280 8 430 40 S710 78 880 42 S1160 4 1300 30 S1400 52 1440 42 V90 H0 Z" />
        </svg>
        <span className="cta-orbit cta-orbit-left" aria-hidden="true" />
        <span className="cta-orbit cta-orbit-right" aria-hidden="true" />
        <h2>Yuk, mulai kenali cara belajarmu!</h2>

        <p>
          Temukan cara belajar yang pas dan jadikan pengalaman belajarmu lebih
          menyenangkan.
        </p>

        <button onClick={onStart}>Mulai Kuis Sekarang</button>
      </section>

      <footer className="landing-footer">
        <p>BelajarPas. © 2026</p>
      </footer>
    </main>
  );
}

export default Landing;
