import clsx from "clsx";
import Image from "next/image";
import { FeedbackForm } from "@/features";
import styles from "./feedback-section.module.css";

export const FeedbackSection = () => {
  return (
    <section className="section">
      <div className={clsx("container", styles.container)}>
        <div className={styles.grid}>
          <div className={styles.image}>
            <Image
              src="/image/form/feedback.png"
              alt=""
              width={656}
              height={600}
              priority
            />
          </div>
          <FeedbackForm alias="question" />
        </div>
      </div>
    </section>
  );
};
