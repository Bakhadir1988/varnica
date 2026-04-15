import clsx from "clsx";
import Image from "next/image";
import { SafeHtml } from "@/shared/lib";
import { type TizerCardDto } from "../model/types";
import styles from "./tizer-card.module.css";

export const TizerCard = ({ item }: { item: TizerCardDto }) => {
  return (
    <div className={styles.root}>
      <span className={clsx("fw-bold", styles.title)}>{item.title}</span>
      <SafeHtml html={item.text} className={styles.text} />
      <div className={styles.image}>
        <Image
          src="/image/tizer-background-imge.png"
          alt={item.title}
          width={200}
          height={200}
          priority
        />
      </div>
    </div>
  );
};
