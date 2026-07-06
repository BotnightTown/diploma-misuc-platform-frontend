"use client";

import { SyntheticEvent, useEffect, useState, MouseEvent } from "react";
import { X, Disc3, Eye, EyeOff } from "lucide-react";
import { useAuthModal } from "@/context/AuthModalContext";
import { useAuth } from "@/context/AuthContext";
import { apiClient } from "@/lib/hateoas";
import TextareaField from "./TextareaField";
import Field from "./Field";

export default function AuthModal() {
  const { isOpen, tab, setTab, closeModal } = useAuthModal();
  const { login } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [mouseDownTarget, setMouseDownTarget] = useState<EventTarget | null>(
    null,
  );

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") closeModal();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [closeModal]);

  useEffect(() => {
    setError(null);
    setShowPassword(false);
  }, [tab, isOpen]);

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
      // ВИПРАВЛЕНО (#3): дублюємо серверну валідацію пароля,
      // щоб юзер не діставався до 400-помилки з бекенду на порожньому місці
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

    const endpoint = tab === "login" ? "/api/auth/login" : "/api/auth/register";
    const remember = form.get("remember") === "on";
    setIsSubmitting(true);

    const requestData =
      tab === "login"
        ? {
            identifier: form.get("identifier"),
            password: password,
            remember,
          }
        : {
            username: form.get("username"),
            email: form.get("email"),
            password: password,
            bio: form.get("bio"),
          };

    try {
      // ВИПРАВЛЕНО (#6): apiClient замість голого axios —
      // baseURL і withCredentials вже налаштовані там централізовано
      const response = await apiClient.post(endpoint, requestData);
      const result = response.data;

      if (tab === "login") {
        const user = result.data;
        login(result.access_token, user, remember);
        closeModal();
      } else {
        setTab("login");
      }
    } catch (err: any) {
      // ВИПРАВЛЕНО (#10): ProblemDocument серіалізується як { detail, title, ... },
      // поля `message` там немає — раніше serverMessage завжди був undefined
      const serverDetail = err.response?.data?.detail;
      setError(serverDetail || "Помилка з'єднання з сервером");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-bg/70 p-4 backdrop-blur-sm"
      onMouseDown={(e) => setMouseDownTarget(e.target)}
      onMouseUp={handleOverlayMouseUp}
    >
      <div className="relative w-full max-w-md rounded-2xl border border-border bg-surface p-8 shadow-soft">
        <button
          onClick={closeModal}
          aria-label="Закрити"
          className="absolute right-5 top-5 text-faint transition-colors hover:text-ink cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="mb-6 flex items-center gap-2">
          <Disc3 className="h-6 w-6 text-accent" strokeWidth={1.5} />
          <span className="font-display text-lg font-semibold">
            Кав&apos;ярка
          </span>
        </div>

        <h2 className="mb-1 font-display text-xl font-semibold">
          {tab === "login" ? "З поверненням" : "Створити акаунт"}
        </h2>
        <p className="mb-6 text-sm text-muted">
          {tab === "login"
            ? "Повертайтеся за свій столик, на вас уже чекають у кімнатах."
            : "Створюйте власні затишні кімнати та слухайте музику разом із друзями."}
        </p>

        <form key={tab} onSubmit={handleSubmit} className="space-y-4">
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
              className="mb-1.5 block text-sm text-muted"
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
                className="w-full rounded-lg border border-border bg-bg px-3.5 py-2.5 pr-10 text-sm text-ink placeholder:text-faint focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-faint hover:text-muted"
                aria-label={
                  showPassword ? "Приховати пароль" : "Показати пароль"
                }
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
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
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-muted cursor-pointer">
                <input
                  type="checkbox"
                  name="remember"
                  className="h-4 w-4 rounded border-border bg-bg accent-accent cursor-pointer"
                />
                Запам'ятати мене
              </label>
              <button
                type="button"
                className="text-muted hover:text-accent cursor-pointer"
              >
                Забули пароль?
              </button>
            </div>
          )}

          {error && <p className="text-sm text-live">{error}</p>}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-lg bg-accent py-2.5 text-sm font-medium text-bg transition-colors hover:bg-accent-hover disabled:opacity-60 cursor-pointer"
          >
            {isSubmitting
              ? "Зачекайте…"
              : tab === "login"
                ? "Увійти"
                : "Зареєструватися"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-muted">
          {tab === "login" ? (
            <>
              Немає акаунта?{" "}
              <button
                onClick={() => setTab("register")}
                className="text-accent hover:underline"
              >
                Зареєструватися
              </button>
            </>
          ) : (
            <>
              Вже є акаунт?{" "}
              <button
                onClick={() => setTab("login")}
                className="text-accent hover:underline"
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
