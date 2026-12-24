function Form({ onSubmit }) {
  function handleSubmit(event) {
    event.preventDefault();

    const formData = new FormData(event.target);
    const name = formData.get("name").trim();
    const email = formData.get("email").trim();

    onSubmit({ name, email });
  }

  return (
    <section className="form-page">
      <div className="form-header">
        <span className="form-brand">BELAJARPAS</span>
        <h2>Satu langkah lagi!</h2>
        <p>Isi data singkat berikut untuk melihat hasil kuismu.</p>
      </div>

      <div className="form-illustration" aria-hidden="true">
        <svg viewBox="0 0 120 120" fill="none">
          <rect
            x="28"
            y="22"
            width="58"
            height="76"
            rx="8"
            fill="#F3DFCC"
            stroke="#DDB49B"
            strokeWidth="2"
          />
          <path
            d="M42 43H72M42 55H68M42 67H62"
            stroke="#B66D50"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M78 20L91 33L57 67L44 70L47 57L78 20Z"
            fill="#B66D50"
            stroke="#8F513C"
            strokeWidth="2"
          />
          <path
            d="M78 20L84 14C86 12 89 12 91 14L97 20C99 22 99 25 97 27L91 33L78 20Z"
            fill="#DDB49B"
            stroke="#8F513C"
            strokeWidth="2"
          />
          <path d="M44 70L47 57L57 67L44 70Z" fill="#49372F" />
        </svg>
      </div>

      <form onSubmit={handleSubmit} className="user-form">
        <div className="form-group">
          <label htmlFor="name">Nama</label>
          <input
            type="text"
            id="name"
            name="name"
            placeholder="Masukkan namamu"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="nama@email.com"
            required
          />
        </div>

        <button type="submit">Lihat Hasil →</button>
      </form>
    </section>
  );
}

export default Form;
