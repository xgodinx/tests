import { render, screen, waitFor } from "@testing-library/react";
import { vi } from "vitest";
import UserProfile from "./UserProfile";

// Мокуємо глобальний fetch
beforeEach(() => {
  vi.restoreAllMocks();
});

test("показує індикатор завантаження", () => {
  // не чекаємо завершення fetch — просто рендеримо
  render(<UserProfile />);
  expect(screen.getByText(/loading/i)).toBeInTheDocument();
});

test("відображає дані користувача після успішного запиту", async () => {
  const mockUser = { name: "Leanne Graham", email: "leanne@example.com" };

  vi.spyOn(global, "fetch").mockResolvedValueOnce({
    ok: true,
    json: async () => mockUser,
  });

  render(<UserProfile />);

  // чекаємо поки з’явиться ім’я користувача
  await waitFor(() =>
    expect(screen.getByText(mockUser.name)).toBeInTheDocument()
  );

  expect(screen.getByText(mockUser.email)).toBeInTheDocument();
});

test("відображає повідомлення про помилку, якщо запит не вдався", async () => {
  vi.spyOn(global, "fetch").mockResolvedValueOnce({
    ok: false,
  });

  render(<UserProfile />);

  await waitFor(() =>
    expect(screen.getByRole("alert")).toHaveTextContent(/failed to fetch user/i)
  );
});
