import { useFirestore } from "../../firebase/useFirestore";
import "./itemList.css";
import Item from "../item/item";

const ItemList = () => {
  const { items } = useFirestore();

  console.log("Rendering Items:", items); // Debugging

  return (
    <div className="item-list">
      {items.length > 0 ? (
        items.map((item) => {
          return <Item item={item} key={item.id} />;
        })
      ) : (
        <p>Loading items or no data available...</p>
      )}
    </div>
  );
};

export default ItemList;
