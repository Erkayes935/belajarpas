const learningStyles = {
  visual: {
    name: "Visual",
    tip: [
      "Buat peta konsep untuk menghubungkan materi yang saling berkaitan.",
      "Gunakan tabel perbandingan untuk memahami konsep yang mirip.",
      "Ubah materi panjang menjadi diagram atau infografis sederhana.",
    ],
  },
  auditory: {
    name: "Auditori",
    tip: [
      "Coba teknik teach-back dengan menjelaskan kembali materi menggunakan bahasamu sendiri.",
      "Rekam penjelasan singkat, lalu dengarkan kembali untuk mengevaluasi pemahaman.",
      "Diskusikan materi dengan teman menggunakan pertanyaan terbuka.",
    ],
  },
  kinesthetic: {
    name: "Kinestetik",
    tip: [
      "Terapkan materi melalui latihan soal atau simulasi kasus.",
      "Buat proyek kecil untuk menguji pemahaman secara langsung.",
      "Pecah materi menjadi sesi belajar singkat yang diselingi aktivitas praktik.",
    ],
  },
};

function Result({ answers, userData, onRestart }) {
  const scores = {
    visual: 0,
    auditory: 0,
    kinesthetic: 0,
  };

  Object.values(answers).forEach((answer) => {
    if (scores[answer] !== undefined) {
      scores[answer]++;
    }
  });

  const highestScore = Math.max(...Object.values(scores));

  const winners = Object.keys(scores).filter(
    (style) => scores[style] === highestScore,
  );

  const isBalanced = winners.length === 3;

  const resultTitle = isBalanced
    ? "Seimbang"
    : winners.map((style) => learningStyles[style].name).join(" & ");

  return (
    <section className="result-page">
      <span className="result-brand">BELAJARPAS</span>

      <p>HASIL KUISMU</p>

      <h2>Hai, {userData.name}!</h2>

      <div className="result-summary">
        <span>GAYA BELAJAR DOMINANMU</span>

        <div className="result-title-wrapper">
          <div className="result-confetti" aria-hidden="true">
            {Array.from({ length: 14 }, (_, index) => (
              <span key={index} />
            ))}
          </div>
          <h1>{resultTitle}</h1>
        </div>
      </div>

      <p>
        {isBalanced
          ? "Kamu menunjukkan kecenderungan yang seimbang pada ketiga cara belajar."
          : winners.length > 1
            ? "Kamu memiliki kecenderungan yang sama kuat pada beberapa cara belajar."
            : `Kamu memiliki kecenderungan belajar ${learningStyles[winners[0]].name.toLowerCase()}.`}
      </p>

      <div className="result-scores">
        {Object.entries(scores).map(([style, score]) => (
          <div className="score-item" key={style}>
            <span>{learningStyles[style].name}</span>
            <strong>{score} / 8</strong>
          </div>
        ))}
      </div>

      <div className="result-tips">
        <h3>Tips belajar untukmu</h3>

        {winners.map((style) => (
          <div key={style}>
            <h4>{learningStyles[style].name}</h4>
            <ul>
              {learningStyles[style].tip.map((tip, index) => (
                <li key={index}>{tip}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <p className="result-note">
        Hasil ini menggambarkan preferensi belajar berdasarkan jawabanmu, bukan
        ukuran kecerdasan atau kemampuan akademik. Kamu tetap bisa menggunakan
        berbagai cara belajar sesuai kebutuhan.
      </p>

      <button type="button" onClick={onRestart}>
        Coba Lagi ↻
      </button>
    </section>
  );
}

export default Result;
