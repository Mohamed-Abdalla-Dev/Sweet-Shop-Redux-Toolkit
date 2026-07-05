import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { ordered, restocked } from "../features/cake/cakeSlice";

const CakeView = () => {
  const numOfCakes = useSelector((state) => state.cake.numOfCakes);
  const dispatch = useDispatch();
  const [restockValue, setRestockValue] = useState(1);

  return (
    <div className="view-card cake-card">
      <h2>
        🎂 Number of Cakes: <span className="cake-count">{numOfCakes}</span>
      </h2>

      <button
        className="btn-order btn-cake"
        onClick={() => dispatch(ordered())}
        disabled={numOfCakes === 0}
      >
        {numOfCakes === 0 ? "Out of Stock" : "Order Cake"}
      </button>

      <input
        type="number"
        className="input-stock"
        value={restockValue}
        onChange={(e) => setRestockValue(parseInt(e.target.value) || 0)}
      />
      <button
        className="btn-restock"
        onClick={() => dispatch(restocked(restockValue))}
      >
        Restock Cakes
      </button>
    </div>
  );
};

export default CakeView;
