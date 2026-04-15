import clsx from "clsx";
import Image from "next/image";
import Link from "next/link";
import { API_PATHS } from "@/shared/config/site-config";
import { SafeHtml } from "@/shared/lib";
import { Button } from "@/shared/ui";
import styles from "./home-about.module.css";

type HomeAboutProps = {
  data: {
    item_id: string;
    title: string;
    text?: string | null;
    image?: string | null;
  };
};

export const HomeAbout = ({ data }: HomeAboutProps) => {
  const { title, text, image } = data;

  return (
    <section className="section">
      <div className={clsx("container", styles.container)}>
        <div className={styles.grid}>
          <div className={styles.item}>
            <h2 className={clsx("separate", styles.title)}>{title}</h2>
            {text && <SafeHtml html={text} className={styles.text} />}
            <Button asChild className={styles.button}>
              <Link href="/about">Подробнее</Link>
            </Button>
          </div>
          <div className={styles.item}>
            {image && (
              <Image
                className={styles.image}
                src={API_PATHS.IMAGE + image}
                alt={title}
                width={700}
                height={400}
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
