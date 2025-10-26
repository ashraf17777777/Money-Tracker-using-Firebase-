import "./header.css";
import { useFirestore } from "../../firebase/useFirestore";

const Header = () => {
  const { totalBudget } = useFirestore();
  return (
    <div className="header">
      <div className="header__title">
        <h1>Money Tracker</h1>
      </div>
      <div className="header__balance">${totalBudget}</div>
    </div>
  );
};

export default Header;
