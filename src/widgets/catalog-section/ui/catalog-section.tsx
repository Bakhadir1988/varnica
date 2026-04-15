import clsx from "clsx";
import Link from "next/link";
import { CatalogSectionCard, type CatalogSectionCardDto } from "@/entities";
import { SafeHtml } from "@/shared/lib";
import { Button } from "@/shared/ui";
import styles from "./catalog-section.module.css";

type CatalogSectionProps = {
  data: {
    item_id: string;
    title: string;
    text?: string | null;
    catalog?: CatalogSectionCardDto[];
  };
};

export const CatalogSection = ({ data }: CatalogSectionProps) => {
  const { title, text, catalog } = data;

  return (
    <section className="section">
      <div className={clsx("container", styles.container)}>
        <div className={styles.heading}>
          <h2 className="separate">{title}</h2>
          <Button asChild className={styles.link}>
            <Link href="/catalog/">Смотреть каталог</Link>
          </Button>
          {text && <SafeHtml html={text} className={styles.text} />}
        </div>

        <div className={styles.items}>
          {catalog &&
            Object.values(catalog).map((item) => (
              <CatalogSectionCard key={item.item_id} item={item} />
            ))}
        </div>
      </div>
    </section>
  );
};
