import styles from "./App.module.css";
import Button from "./components/Button/Button";
import "../src/constants//variables.css";
import { useState } from "react";
import { CustomCheckbox } from "./components/CustomCheckbox/CustomCheckbox";
import { Card } from "./components/Card/Card";

function App() {
  const [isChecked, setIsChecked] = useState(false);
  const [pages, setPages] = useState([
    { title: "Page 1", selected: false },
    { title: "Page 2", selected: false },
    { title: "Page 3", selected: false },
    { title: "Page 4", selected: false },
  ]);

  const handleChangePages = (index) => {
    const update = [...pages];
    update[index].selected = !update[index].selected;
    setPages(update);
  };
  return (
    <div className="App">
      <Card>
        <div className={styles.page_item}>
          <p>All pages</p>
          <CustomCheckbox
            checked={isChecked}
            onChange={() => setIsChecked(!isChecked)}
          />
        </div>
        <div className={styles.divider} />

        {pages?.map((item, index) => (
          <div className={styles.page_item} key={index}>
            <p>{item.title}</p>
            <CustomCheckbox
              checked={isChecked || item.selected}
              onChange={() => handleChangePages(index)}
            />
          </div>
        ))}

        <div className={styles.divider} />

        <Button label={"Done"} />
      </Card>
    </div>
  );
}

export default App;
