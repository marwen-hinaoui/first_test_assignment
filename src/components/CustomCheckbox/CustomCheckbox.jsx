import styles from "./CustomCheckbox.module.css";

export function CustomCheckbox({ checked, onChange }) {
  return (
    <label className={styles.wrapper}>
      <input type="checkbox" checked={checked} onChange={onChange} />
      <span className={styles.custom_checkbox}></span>
    </label>
  );
}
