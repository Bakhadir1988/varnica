import { useQuery } from "@tanstack/react-query";
import clsx from "clsx";
import Image from "next/image";
import { type FieldValues, type SubmitHandler, useForm } from "react-hook-form";
import { SafeHtml } from "@/shared/lib";
import { Button, Checkbox, Input, Textarea } from "@/shared/ui";
import { fetchFormConfig } from "../api/fetch-form";
import { FormFieldType } from "../model/types";
import styles from "./feedback-form.module.css";

export const FeedbackForm = ({ alias }: { alias: string }) => {
  const { data } = useQuery({
    queryKey: ["feedback-form"],
    queryFn: () => fetchFormConfig(alias),
  });

  const fieldsGroupProps = data?.fields.__nogroup?.props;

  console.log(fieldsGroupProps);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    setError,
  } = useForm<FieldValues>();

  // const mutation = useMutation({
  //   mutationFn: (values: FieldValues) => {
  //     if (!data) throw new Error("Config not loaded");
  //     return console.log(values, data);
  //   },
  //   onSuccess: () => {
  //     reset();
  //   },
  //   onError: (error) => {
  //     console.error("Ошибка отправки:", error);
  //     setError("root", {
  //       type: "manual",
  //       message: "Ошибка отправки данных",
  //     });
  //   },
  // });
  //

  const onSubmit: SubmitHandler<FieldValues> = async (data: FieldValues) => {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    console.log("data", data);
    reset();
  };

  console.log(FormFieldType);

  return (
    <form className={styles.root} onSubmit={handleSubmit(onSubmit)}>
      <Image
        className={styles.image}
        src="/image/form/background.png"
        alt="feedback"
        fill
      />

      <div className={styles.heading}>
        <span className={clsx("uppercase", styles.title)}>
          {data?.form.title}
        </span>
        {data?.form.description && <SafeHtml html={data?.form.description} />}
      </div>

      <div className={styles.fields}>
        {fieldsGroupProps &&
          Object.values(fieldsGroupProps).map((field) => (
            <div key={field.prop_id} className={styles.group}>
              {field.type === FormFieldType.PHONE ? (
                <Input
                  {...register(field.tpl_key)}
                  type="tel"
                  placeholder={field.title}
                />
              ) : field.type === FormFieldType.TEXT ? (
                <Textarea
                  id={field.prop_id}
                  placeholder={field.title}
                  {...register(field.tpl_key)}
                />
              ) : (
                <Input
                  {...register(field.tpl_key)}
                  type={field.type === FormFieldType.EMAIL ? "email" : "text"}
                  placeholder={field.title}
                />
              )}
              {errors[field.prop_id] && <p style={{ color: "red" }}>111</p>}
            </div>
          ))}

        <div className={styles.agreement}>
          <Checkbox label="Я соглашаюсь на обработку моих <a href='/privacy-policy'>персональных данных</a> и принимаю условия <a href='/privacy-policy'>политики конфиденциальности</a>" />
        </div>
      </div>

      <Button
        disabled={isSubmitting}
        variant="secondary"
        className={styles.submit}
      >
        {isSubmitting ? "Отправка..." : "Отправить"}
      </Button>
    </form>
  );
};
