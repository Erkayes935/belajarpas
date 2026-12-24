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
