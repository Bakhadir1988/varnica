import clsx from "clsx";
import { TizerCard, type TizerCardDto } from "@/entities";
import styles from "./tizers.module.css";

type TizersProps = {
  data: {
    item_id: string;
    title: string;
    items?: TizerCardDto[];
  };
  isTitle?: boolean;
};

export const Tizers = ({ data, isTitle }: TizersProps) => {
  const { title, items } = data;

  return (
    <section className="section">
      <div className={clsx("container", styles.container)}>
        {isTitle ? (
          <div className={styles.content}>
            <h2 className="separate">{title}</h2>
            <div className={styles.items}>
              {items?.map((item) => (
                <TizerCard key={item.item_id} item={item} />
              ))}
            </div>
          </div>
        ) : (
          <div className={styles.items}>
            {data.items?.map((item) => (
              <TizerCard key={item.item_id} item={item} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
