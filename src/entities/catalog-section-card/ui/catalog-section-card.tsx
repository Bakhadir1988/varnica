import clsx from "clsx";
import Image from "next/image";
import Link from "next/link";
import { API_PATHS } from "@/shared/config/site-config";
import { type CatalogSectionCardDto } from "../model/types";
import styles from "./catalog-section-card.module.css";

export const CatalogSectionCard = ({
  item,
}: {
  item: CatalogSectionCardDto;
}) => {
  const { title, url, imgs } = item;

  return (
    <Link href={url} className={clsx("uppercase", styles.root)}>
      <Image
        src={API_PATHS.IMAGE + imgs[0]}
        alt={title}
        width={600}
        height={600}
        className={styles.image}
      />
      <div className={styles.title}>
        <span>{title}</span>
      </div>
    </Link>
  );
};
