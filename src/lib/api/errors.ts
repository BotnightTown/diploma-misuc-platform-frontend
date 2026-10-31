import { isAxiosError } from "axios";

interface ProblemDocumentResponse {
  title?: unknown;
  detail?: unknown;
  status?: unknown;
  type?: unknown;
  instance?: unknown;
  error?: unknown;
  message?: unknown;
}

function isProblemDocumentResponse(value: unknown): value is ProblemDocumentResponse {
  return typeof value === "object" && value !== null;
}

function getString(value: unknown): string | undefined {
  return typeof value === "string" && value.trim() ? value.trim() : undefined;
}

export function getApiErrorMessage(error: unknown): string {
  if (!isAxiosError<unknown>(error)) {
    return "Сталася неочікувана помилка";
  }

  const response = error.response;
  if (!response) {
    return "Помилка з'єднання з сервером";
  }

  if (isProblemDocumentResponse(response.data)) {
    const title = getString(response.data.title) ?? getString(response.data.error);
    const detail = getString(response.data.detail) ?? getString(response.data.message);

    if (title && detail && title !== detail) {
      return `${title}: ${detail}`;
    }
    if (detail) return detail;
    if (title) return title;
  }

  return `Не вдалося виконати запит (HTTP ${response.status})`;
}
