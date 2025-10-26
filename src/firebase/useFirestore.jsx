import { useEffect, useState } from "react";
import { db } from "./firebase";
import {
  getDocs,
  collection,
  addDoc,
  doc,
  deleteDoc,
  orderBy,
} from "firebase/firestore";

// Custom Hook to Fetch, Add & Delete Firestore Data
export const useFirestore = () => {
  const [items, setItems] = useState([]);
  const [totalBudget, setTotalBudget] = useState(0); // ✅ Added state for total budget

  useEffect(() => {
    const fetchData = async () => {
      try {
        console.log("Fetching data from Firestore...");
        const querySnapshot = await getDocs(
          collection(db, "Items"),
          orderBy("date")
        );

        if (querySnapshot.empty) {
          console.log("No documents found in the 'Items' collection.");
        }

        const data = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        console.log("Fetched Firestore Data:", data);
        setItems(data);
        calculateTotalBudget(data); // ✅ Calculate total budget after fetching
      } catch (error) {
        console.error("Error fetching Firestore data:", error);
      }
    };

    fetchData();
  }); // ✅ Added dependency array to prevent infinite loop

  // ✅ Corrected addItems Function for Firebase v9+
  const addItems = async (item, amount) => {
    try {
      console.log("Adding item:", item, "with amount:", amount);
      const docRef = await addDoc(collection(db, "Items"), {
        ...item,
        amount,
      });
      console.log("Item successfully added to Firestore!");

      // Update the state with the new item
      const newItem = { id: docRef.id, ...item, amount };
      setItems((prevItems) => {
        const updatedItems = [...prevItems, newItem];
        calculateTotalBudget(updatedItems); // ✅ Update total budget after adding an item
        return updatedItems;
      });
    } catch (error) {
      console.error("Error adding item:", error);
    }
  };

  const deleteItem = async (id) => {
    try {
      await deleteDoc(doc(db, "Items", id)); // ✅ Correct syntax for v9+
      console.log(`✅ Item with ID ${id} deleted successfully.`);

      // Update state after deletion
      setItems((prevItems) => {
        const updatedItems = prevItems.filter((item) => item.id !== id);
        calculateTotalBudget(updatedItems); // ✅ Update total budget after deletion
        return updatedItems;
      });
    } catch (error) {
      console.error("❌ Error deleting item:", error);
    }
  };

  // ✅ Calculate total budget
  const calculateTotalBudget = (itemsList) => {
    const total = itemsList.reduce((sum, item) => sum + item.amount, 0);
    setTotalBudget(total);
  };

  return { items, addItems, deleteItem, totalBudget };
};

// Outdated version

// import { useState, useEffect } from 'react';
// import { db } from '../firebase/firebase';

// export const useFirestore = () => {
//   const [items, setItems] = useState([]);
//   const [budget, setBudget] = useState(0);

//   useEffect(() => {
//     const unsubscribe = db
//       .collection('items')
//       .orderBy('date')
//       .onSnapshot((snap) => {
//         let fetched = snap.docs.map((doc) => {
//           return { ...doc.data(), id: doc.id };
//         });

//         let budget = snap.docs.map((doc) => {
//           return doc.data().amount;
//         });

//         setItems(fetched);
//         setBudget(
//           budget.length > 0 && budget.reduce((acc, curr) => acc + curr),
//           0
//         );
//       });
//     return unsubscribe;
//   }, []);

//   const addItem = async (item, amount) => {
//     await db.collection('items').add({
//       ...item,
//       amount,
//     });
//   };

//   const deleteItem = async (id) => {
//     await db.collection('items').doc(id).delete();
//   };

//   return { items, addItem, budget, deleteItem };
// };

// Updated version

// import { useEffect, useState } from "react";
// import { db } from "./firebase";
// import {
//   collection,
//   onSnapshot,
//   orderBy,
//   query,
//   addDoc,
//   deleteDoc,
//   doc,
// } from "firebase/firestore";

// export const useFirestore = () => {
//   const [items, setItems] = useState([]);
//   const [budget, setBudget] = useState(0);

//   useEffect(() => {
//     const q = query(collection(db, "items"), orderBy("date"));

//     const unsubscribe = onSnapshot(q, (snapshot) => {
//       let fetched = snapshot.docs.map((doc) => ({
//         ...doc.data(),
//         id: doc.id,
//       }));

//       let budget = fetched.map((item) => item.amount);

//       setItems(fetched);
//       setBudget(budget.length > 0 ? budget.reduce((acc, curr) => acc + curr, 0) : 0);
//     });

//     return () => unsubscribe(); // Cleanup listener on unmount
//   }, []);

//   const addItem = async (item, amount) => {
//     try {
//       await addDoc(collection(db, "items"), {
//         ...item,
//         amount,
//       });
//     } catch (error) {
//       console.error("Error adding item:", error);
//     }
//   };

//   const deleteItem = async (id) => {
//     try {
//       await deleteDoc(doc(db, "items", id));
//     } catch (error) {
//       console.error("Error deleting item:", error);
//     }
//   };

//   return { items, addItem, budget, deleteItem };
// };
