import styles from "./stat.module.css";

interface StatProps {
  value: string;
  suffix?: string;
  label?: string;
}

export function Stat({ value, suffix, label }: StatProps) {
  return (
    <div className={styles.stat}>
      <p className={`type-numeric ${styles.value}`}>
        {value}
        {suffix ? <span className={styles.suffix}>{suffix}</span> : null}
      </p>
      {label ? <p className={`type-label ${styles.label}`}>{label}</p> : null}
    </div>
  );
}
