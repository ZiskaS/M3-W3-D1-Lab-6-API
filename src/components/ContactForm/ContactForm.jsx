import { useCallback } from "react";
import styles from "./ContactForm.module.css";

export default function ContactForm() {
  const handleSubmit = useCallback((e) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    const fd = new FormData(form);
    const data = {};
    for (const [key, value] of fd.entries()) {
      if (key in data) {
        if (Array.isArray(data[key])) data[key].push(value);
        else data[key] = [data[key], value];
      } else {
        data[key] = value;
      }
    }
    console.log("📦 FormData Payload:", data);
  }, []);

  const handleReset = useCallback(() => console.log("↩️ Form reset"), []);

  return (
    <section className={styles.wrap}>
      <header className={styles.header}>
        <h2>Contáctame</h2>
        <p className={styles.subtitle}>Formulario de contacto</p>
      </header>

      <form className={styles.form} onSubmit={handleSubmit} onReset={handleReset} noValidate>
        <div className={styles.row}>
          <div className={styles.inputGroup}>
            <label htmlFor="name">Nombre *</label>
            <input className={styles.input} name="name" type="text" required placeholder="Tu nombre" />
          </div>

          <div className={styles.inputGroup}>
            <label htmlFor="email">Email *</label>
            <input className={styles.input} name="email" type="email" required placeholder="tu@email.com" />
          </div>
        </div>

        <div className={`${styles.inputGroup} ${styles.column}`}>
          <label htmlFor="message">Mensaje *</label>
          <textarea className={styles.textarea} name="message" required rows={5} placeholder="Escribe tu mensaje…"></textarea>
        </div>

        <div className={styles.actions}>
          <button type="reset" className={styles.btnSecondary}>Reset</button>
          <button type="submit" className={styles.btnPrimary}>Enviar</button>
        </div>
      </form>
    </section>
  );
}
