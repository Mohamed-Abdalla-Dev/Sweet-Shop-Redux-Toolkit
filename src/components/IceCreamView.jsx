import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { ordered, restocked } from "../features/iceCream/iceCreamSlice";

const IceCreamView = () => {
  const numOfIceCreams = useSelector((state) => state.iceCream.numOfIceCreams);
  const dispatch = useDispatch();
  const [restockValue, setRestockValue] = useState(1);

  return (
    <div className="view-card icecream-card">
      <h2>
        🍦 Number of Ice Creams:{" "}
        <span className="icecream-count">{numOfIceCreams}</span>
      </h2>

      <button
        className="btn-order btn-icecream"
        onClick={() => dispatch(ordered())}
        disabled={numOfIceCreams === 0}
      >
        {numOfIceCreams === 0 ? "Out of Stock" : "Order Ice Cream"}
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
        Restock Ice Creams
      </button>
    </div>
  );
};

export default IceCreamView;
