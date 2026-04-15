import clsx from "clsx";
import Image from "next/image";
import { SafeHtml } from "@/shared/lib";
import { Button, Checkbox, Input, Textarea } from "@/shared/ui";
import styles from "./feedback-form.module.css";

export const FeedbackForm = () => {
  return (
    <form className={styles.root}>
      <Image
        className={styles.image}
        src="/image/form/background.png"
        alt="feedback"
        fill
      />

      <div className={styles.heading}>
        <span className={clsx("uppercase", styles.title)}>
          Остались вопросы?
        </span>
        <SafeHtml html="Задайте нам вопрос и мы свяжемся с Вами в ближайшее время!" />
      </div>

      <div className={styles.fields}>
        <div className={styles.group}>
          <Input placeholder="Имя" />
        </div>
        <div className={styles.group}>
          <Input placeholder="Телефон" />
        </div>
        <div className={styles.group}>
          <Input placeholder="E-mail" />
        </div>
        <div className={styles.group}>
          <Textarea placeholder="Ваш вопрос" />
        </div>
        <div className={styles.agreement}>
          <Checkbox label="Я соглашаюсь на обработку моих <a href='/privacy-policy'>персональных данных</a> и принимаю условия <a href='/privacy-policy'>политики конфиденциальности</a>" />
        </div>
      </div>

      <Button variant="secondary" className={styles.submit}>
        Отправить
      </Button>
    </form>
  );
};
