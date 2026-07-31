"use client";

import { SyntheticEvent, useEffect, useState, MouseEvent } from "react";
import { isAxiosError } from "axios";
import { X, Eye, EyeOff, Waves } from "lucide-react";
import { useAuthModal } from "@/context/AuthModalContext";
import { useAuth } from "@/context/AuthContext";
import { authApi } from "@/lib/api/auth";
import Field from "../Auth/Field";
import TextareaField from "../Auth/TextareaField";

export default function AuthModal() {
  const { isOpen, tab, setTab, closeModal } = useAuthModal();
  const { login } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [mouseDownTarget, setMouseDownTarget] = useState<EventTarget | null>(null);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") closeModal();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [closeModal]);

  if (!isOpen) return null;

  const handleOverlayMouseUp = (e: MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget && mouseDownTarget === e.currentTarget) {
      closeModal();
    }
  };

  async function handleSubmit(e: SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    const form = new FormData(e.currentTarget);
    const password = form.get("password") as string;

    if (tab === "register") {
      const confirm = form.get("confirmPassword") as string;
      if (password !== confirm) {
        setError("Паролі не збігаються");
        return;
      }
      if (password.length < 8) {
        setError("Пароль має містити щонайменше 8 символів");
        return;
      }
      if (!/[a-zA-Z]/.test(password)) {
        setError("Пароль має містити щонайменше одну літеру");
        return;
      }
      if (!/\d/.test(password)) {
        setError("Пароль має містити щонайменше одну цифру");
        return;
      }
      if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
        setError("Пароль має містити щонайменше один спеціальний символ");
        return;
      }
    }

    const remember = form.get("remember") === "on";
    setIsSubmitting(true);

    try {
      if (tab === "login") {
        const result = await authApi.login({
          identifier: form.get("identifier"),
          password,
          remember,
        });
        login(result.access_token, result.data, remember);
        closeModal();
      } else {
        await authApi.register({
          username: form.get("username"),
          email: form.get("email"),
          password,
          bio: form.get("bio"),
        });
        setTab("login");
      }
    } catch (err: unknown) {
      const serverDetail = isAxiosError<{ detail?: string }>(err)
        ? err.response?.data?.detail
        : undefined;
      setError(serverDetail || "Помилка з'єднання з сервером");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-md"
      onMouseDown={(e) => setMouseDownTarget(e.target)}
      onMouseUp={handleOverlayMouseUp}
    >
      <div
        className="relative w-full max-w-md rounded-2xl border p-8 shadow-2xl transition-all"
        style={{
          backgroundColor: "var(--sidebar)",
          borderColor: "var(--sidebar-border)",
          color: "var(--sidebar-foreground)",
        }}
      >
        {/* Кнопка закриття */}
        <button
          onClick={closeModal}
          aria-label="Закрити"
          className="absolute right-5 top-5 p-1 rounded-lg text-neutral-400 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Логотип */}
        <div className="mb-6 flex items-center gap-2.5 select-none">
          <div
            className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0"
            style={{ background: "linear-gradient(135deg, #45c270, #21CDC3)" }}
          >
            <Waves
              size={16}
              className="text-white"
            />
          </div>
          <span className="font-extrabold text-lg tracking-tight text-white">Harmoniq</span>
        </div>

        {/* Заголовок та опис */}
        <h2 className="mb-1 text-xl font-bold text-white tracking-tight">
          {tab === "login" ? "З поверненням" : "Створити акаунт"}
        </h2>
        <p className="mb-6 text-sm text-muted-foreground leading-relaxed">
          {tab === "login"
            ? "Повертайтеся за свій столик, на вас уже чекають у кімнатах."
            : "Створюйте власні затишні кімнати та слухайте музику разом із друзями."}
        </p>

        <form
          key={tab}
          onSubmit={handleSubmit}
          className="space-y-4"
        >
          {tab === "register" ? (
            <>
              <Field
                label="Ім'я користувача"
                name="username"
                type="text"
                placeholder="Введіть ваше ім'я"
                required
              />
              <Field
                label="Email"
                name="email"
                type="email"
                placeholder="example@mail.com"
                required
              />
            </>
          ) : (
            <Field
              label="Email або ім'я користувача"
              name="identifier"
              type="text"
              placeholder="Введіть email або нікнейм"
              required
            />
          )}

          <div>
            <label
              className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-[var(--muted-foreground)]"
              htmlFor="password"
            >
              Пароль
            </label>
            <div className="relative">
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                placeholder="Введіть пароль"
                required
                minLength={8}
                className="w-full rounded-xl border bg-black/20 px-3.5 py-2.5 pr-10 text-sm text-white placeholder:text-neutral-500 border-[var(--sidebar-border)] focus:border-[var(--primary)] focus:outline-none focus:ring-1 focus:ring-[var(--primary)] transition-all"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-white cursor-pointer transition-colors"
                aria-label={showPassword ? "Приховати пароль" : "Показати пароль"}
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {tab === "register" && (
            <>
              <Field
                label="Підтвердження пароля"
                name="confirmPassword"
                type={showPassword ? "text" : "password"}
                placeholder="Повторіть пароль"
                required
                minLength={8}
              />
              <TextareaField
                label="Про себе"
                name="bio"
                placeholder="Напишіть кілька слів про себе, свої музичні вподобання чи улюблені жанри..."
                rows={3}
              />
            </>
          )}

          {tab === "login" && (
            <div className="flex items-center justify-between text-sm pt-1">
              <label className="flex items-center gap-2 text-[var(--muted-foreground)] hover:text-white cursor-pointer transition-colors text-xs">
                <input
                  type="checkbox"
                  name="remember"
                  className="h-4 w-4 rounded border-[var(--sidebar-border)] bg-black/20 accent-[var(--primary)] cursor-pointer"
                />
                Запам&apos;ятати мене
              </label>
              <button
                type="button"
                className="text-xs text-[var(--muted-foreground)] hover:text-white transition-colors cursor-pointer"
              >
                Забули пароль?
              </button>
            </div>
          )}

          {error && <p className="text-xs text-red-400 font-medium">{error}</p>}

          {/* Кнопка відправки з градієнтом сайдбару */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full mt-2 rounded-xl py-2.5 text-sm font-semibold text-white transition-all duration-150 shadow-md hover:opacity-90 disabled:opacity-50 cursor-pointer text-center"
            style={{ background: "linear-gradient(135deg, #45c270, #21CDC3)" }}
          >
            {isSubmitting ? "Зачекайте…" : tab === "login" ? "Увійти" : "Зареєструватися"}
          </button>
        </form>

        {/* Перемикання табів */}
        <p className="mt-6 text-center text-xs text-[var(--muted-foreground)]">
          {tab === "login" ? (
            <>
              Немає акаунта?{" "}
              <button
                onClick={() => setTab("register")}
                className="text-white font-semibold hover:underline cursor-pointer ml-1"
              >
                Зареєструватися
              </button>
            </>
          ) : (
            <>
              Вже є акаунт?{" "}
              <button
                onClick={() => setTab("login")}
                className="text-white font-semibold hover:underline cursor-pointer ml-1"
              >
                Увійти
              </button>
            </>
          )}
        </p>
      </div>
    </div>
  );
}
