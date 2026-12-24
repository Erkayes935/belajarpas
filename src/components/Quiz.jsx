import { useState } from "react";

const questions = [
  {
    question:
      "Saat mempelajari materi baru, aktivitas mana yang paling membantu?",
    options: [
      { id: "visual", label: "Melihat gambar, diagram atau catatan berwarna." },
      {
        id: "auditory",
        label: "Mendengarkan penjelasan dari pengajar atau teman.",
      },
      {
        id: "kinesthetic",
        label: "Langsung mencoba atau mempraktikkan materinya.",
      },
    ],
  },
  {
    question:
      "Ketika ingin mengingat kembali materi pelajaran, cara apa yang biasanya kamu lakukan?",
    options: [
      {
        id: "kinesthetic",
        label: "Menulis ulang atau mengerjakan latihan soal.",
      },
      {
        id: "visual",
        label: "Membaca ulang catatan dan melihat ilustrasinya.",
      },
      {
        id: "auditory",
        label: "Mengucapkan atau menjelaskan materi dengan suara.",
      },
    ],
  },
  {
    question:
      "Saat pengajar menjelaskan materi yang sulit, hal apa yang bisa membantumu lebih mudah memahami?",
    options: [
      {
        id: "auditory",
        label: "Mendengarkan penjelasan secara lisan dengan detail.",
      },
      { id: "kinesthetic", label: "Melihat contoh praktik langsung." },
      { id: "visual", label: "Melihat contoh gambar atau diagram." },
    ],
  },
  {
    question:
      "Saat belajar melalui video, bagian mana yang paling kamu perhatikan?",
    options: [
      { id: "visual", label: "Tampilan, teks dan ilustrasi dalam video." },
      {
        id: "kinesthetic",
        label: "Mengikuti langkah-langkah praktik yang bisa dicoba langsung.",
      },
      { id: "auditory", label: "Penjelasan atau suara narator." },
    ],
  },
  {
    question:
      "Ketika belajar bersama teman, kegiatan apa yang paling kamu sukai?",
    options: [
      { id: "auditory", label: "Berdiskusi dan saling menjelaskan materi." },
      { id: "visual", label: "Membuat rangkuman atau mind map bersama." },
      {
        id: "kinesthetic",
        label: "Mengerjakan latihan atau tugas kelompok bersama.",
      },
    ],
  },
  {
    question:
      "Saat mempelajari sesuatu yang benar-benar baru, apa yang biasanya kamu lakukan lebih dulu?",
    options: [
      {
        id: "kinesthetic",
        label: "Mencoba sendiri untuk memahami cara kerjanya.",
      },
      { id: "auditory", label: "Mencari podcast atau penjelasan audio." },
      { id: "visual", label: "Mencari contoh gambar atau infografis." },
    ],
  },
  {
    question:
      "Ketika mengingat urutan atau tahapan, cara apa yang paling membantumu?",
    options: [
      { id: "visual", label: "Melihat daftar atau bagan urutannya." },
      { id: "auditory", label: "Mengulang urutannya dengan mengucapkannya." },
      {
        id: "kinesthetic",
        label: "Mempraktikkan setiap tahap secara langsung.",
      },
    ],
  },
  {
    question:
      "Jika punya waktu untuk belajar sesuai pilihanmu sendiri, kegiatan apa yang akan kamu pilih?",
    options: [
      { id: "visual", label: "Membaca buku atau melihat materi visual." },
      {
        id: "auditory",
        label: "Menonton atau mendengarkan penjelasan materi.",
      },
      {
        id: "kinesthetic",
        label: "Membuat sesuatu atau mencoba eksperimen sederhana.",
      },
    ],
  },
];

function Quiz({ onComplete }) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});

  const question = questions[currentQuestion];
  const selectedAnswer = answers[currentQuestion];

  const [direction, setDirection] = useState("next");

  function handleAnswer(optionId) {
    setAnswers((prevAnswers) => ({
      ...prevAnswers,
      [currentQuestion]: optionId,
    }));
  }

  function handleNext() {
    if (!selectedAnswer) return;

    if (currentQuestion < questions.length - 1) {
      setDirection("next");
      setCurrentQuestion((prev) => prev + 1);
    } else {
      onComplete({
        ...answers,
        [currentQuestion]: selectedAnswer,
      });
    }
  }

  function handlePrevious() {
    if (currentQuestion > 0) {
      setDirection("previous");
      setCurrentQuestion(currentQuestion - 1);
    }
  }

  return (
    <section
      className={`quiz question-transition ${
        direction === "next" ? "slide-from-right" : "slide-from-left"
      }`}
      key={currentQuestion}
    >
      <div className="quiz-decor" aria-hidden="true">
        <span className="quiz-ball quiz-ball-primary" />
        <span className="quiz-ball quiz-ball-secondary" />
        <span className="quiz-ball quiz-ball-accent" />
      </div>

      <div className="quiz-header">
        <span className="quiz-brand">BELAJARPAS</span>
        <p className="quiz-instruction">
          Pilih jawaban yang paling menggambarkan kebiasaanmu.
        </p>
      </div>

      <p className="quiz-progress">PERTANYAAN {currentQuestion + 1}</p>

      {/* Progress bar dan pertanyaan tetap seperti sebelumnya */}

      <div className="progress-bar">
        <div
          className="progress-fill"
          style={{
            width: `${((currentQuestion + 1) / 8) * 100}%`,
          }}
        ></div>
      </div>

      <h2>{question.question}</h2>

      <div className="quiz-options">
        {question.options.map((option) => (
          <button
            key={option.id}
            type="button"
            className={selectedAnswer === option.id ? "selected" : ""}
            onClick={() => handleAnswer(option.id)}
          >
            <span>{option.label}</span>

            {selectedAnswer === option.id && (
              <span className="selection-check">✓</span>
            )}
          </button>
        ))}
      </div>

      <div className="quiz-navigation">
        {currentQuestion > 0 && (
          <button type="button" onClick={handlePrevious}>
            ← Sebelumnya
          </button>
        )}

        <button type="button" onClick={handleNext} disabled={!selectedAnswer}>
          {currentQuestion === questions.length - 1
            ? "Lihat Hasil →"
            : "Selanjutnya →"}
        </button>
      </div>
    </section>
  );
}

export default Quiz;
