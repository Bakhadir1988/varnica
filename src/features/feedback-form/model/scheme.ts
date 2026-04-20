import { z } from "zod";

export const feedbackSchema = z.object({
  name: z.string().min(4, "Имя должно содержать минимум 4 символа"),
  phone: z.string().min(10, "Номер телефона должен содержать минимум 10 цифр"),
  email: z.string().email("Некорректный email"),
  question: z.string().min(1, "Вопрос не может быть пустым"),
});

export type FormFileds = z.infer<typeof feedbackSchema>;
