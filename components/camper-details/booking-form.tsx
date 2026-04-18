"use client";

import { useState, useTransition } from "react";
import { createBookingRequest } from "@/lib/api";
import styles from "./booking-form.module.css";

type BookingFormProps = {
  camperId: string;
};

const initialState = {
  name: "",
  email: "",
};

export function BookingForm({ camperId }: BookingFormProps) {
  const [formData, setFormData] = useState(initialState);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [isPending, startTransition] = useTransition();

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target;

    setFormData((currentState) => ({
      ...currentState,
      [name]: value,
    }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage("");
    setError("");

    startTransition(async () => {
      try {
        const response = await createBookingRequest(camperId, {
          name: formData.name.trim(),
          email: formData.email.trim(),
        });

        setMessage(response.message);
        setFormData(initialState);
      } catch {
        setError("Something went wrong. Please try again.");
      }
    });
  };

  return (
    <section className={styles.card}>
      <h2 className={styles.title}>Book your campervan now</h2>
      <p className={styles.subtitle}>
        Stay connected! We are always ready to help you.
      </p>

      <form className={styles.form} onSubmit={handleSubmit}>
        <input
          className={styles.input}
          type="text"
          name="name"
          placeholder="Name*"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <input
          className={styles.input}
          type="email"
          name="email"
          placeholder="Email*"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <button className="primary-button" type="submit" disabled={isPending}>
          {isPending ? "Sending..." : "Send"}
        </button>
      </form>

      {message ? <p className={styles.success}>{message}</p> : null}
      {error ? <p className={styles.error}>{error}</p> : null}
    </section>
  );
}
