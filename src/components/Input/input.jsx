import { useFirestore } from "../../firebase/useFirestore";
import "./input.css";
import { useRef, useState } from "react";

const Input = () => {
  const { addItems } = useFirestore();
  const [item, setItem] = useState({ title: "", type: "", date: "" });
  const [amount, setAmount] = useState("");
  const handleChange = ({ target }) => {
    setItem({
      ...item,
      [target.name]: target.value,
      type: selectedOption.current.value,
    });
  };
  const selectedOption = useRef(null);
  const handleAmount = ({ target }) => {
    setAmount(target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    let actualCurrent =
      selectedOption.current.value === "expense"
        ? -Math.abs(parseInt(amount))
        : parseInt(amount);
    await addItems(item, actualCurrent);
    setItem({ title: "", type: "", date: "" });
    setAmount("");
  };

  return (
    <>
      <div className="input">
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="title"
            placeholder="Enter a title"
            onChange={handleChange}
            value={item.title}
          />
          <input
            type="number"
            name="amount"
            placeholder="Amount"
            onChange={handleAmount}
            value={amount}
          />
          <input
            type="date"
            name="date"
            placeholder="Date"
            onChange={handleChange}
            value={item.date}
          />

          <label htmlFor="type">Type</label>
          <select name="type" onChange={handleChange} ref={selectedOption}>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
          <input type="submit" value="Add" />
        </form>
      </div>
    </>
  );
};

export default Input;
