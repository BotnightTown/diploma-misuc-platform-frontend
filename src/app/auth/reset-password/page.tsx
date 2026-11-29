"use client";

import { use, useState, type FormEvent } from "react";
import Link from "next/link";
import { authApi } from "@/lib/api/auth";
import { getApiErrorMessage } from "@/lib/api/errors";
import Field from "@/components/auth/Field";

type ResetPasswordPageProps = {
  searchParams: Promise<{ token?: string | string[] }>;
};

export default function ResetPasswordPage({ searchParams }: ResetPasswordPageProps) {
  const params = use(searchParams);
  const token = Array.isArray(params.token) ? params.token[0] : params.token;
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isComplete, setIsComplete] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    const formData = new FormData(event.currentTarget);
    const password = String(formData.get("password") ?? "");
    const confirmation = String(formData.get("confirmPassword") ?? "");

    if (password !== confirmation) {
      setError("Паролі не збігаються.");
      return;
    }

    if (!token) {
      setError("Посилання для скидання пароля відсутнє.");
      return;
    }

    setIsSubmitting(true);
    try {
      await authApi.resetPassword(token, password);
      setIsComplete(true);
    } catch (requestError: unknown) {
      setError(getApiErrorMessage(requestError));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-bg px-4 py-10">
      <section className="w-full max-w-md rounded-2xl border border-(--sidebar-border) bg-(--sidebar) p-8 text-white shadow-2xl">
        <h1 className="mb-2 text-xl font-bold">
          {isComplete ? "Пароль оновлено" : "Створити новий пароль"}
        </h1>
        {isComplete ? (
          <>
            <p className="mb-6 text-sm text-muted-foreground">
              Тепер увійдіть у Harmoniq із новим паролем.
            </p>
            <Link
              href="/auth"
              className="block rounded-xl bg-(--primary) px-4 py-2.5 text-center text-sm font-semibold text-white"
            >
              Перейти до входу
            </Link>
          </>
        ) : !token ? (
          <>
            <p className="mb-6 text-sm text-muted-foreground">
              Це посилання некоректне або застаріле. Запросіть нове посилання для скидання.
            </p>
            <Link
              href="/auth"
              className="text-sm font-semibold hover:underline"
            >
              Повернутися до входу
            </Link>
          </>
        ) : (
          <>
            <p className="mb-6 text-sm text-muted-foreground">
              Пароль має містити щонайменше 8 символів, літеру, цифру та спеціальний символ.
            </p>
            <form
              onSubmit={handleSubmit}
              className="space-y-4"
            >
              <Field
                label="Новий пароль"
                name="password"
                type="password"
                placeholder="Введіть новий пароль"
                minLength={8}
                required
              />
              <Field
                label="Підтвердження пароля"
                name="confirmPassword"
                type="password"
                placeholder="Повторіть новий пароль"
                minLength={8}
                required
              />
              {error && (
                <p
                  className="text-xs font-medium text-red-400"
                  role="alert"
                >
                  {error}
                </p>
              )}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-xl bg-(--primary) px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-50"
              >
                {isSubmitting ? "Зачекайте…" : "Зберегти новий пароль"}
              </button>
            </form>
          </>
        )}
      </section>
    </main>
  );
}
