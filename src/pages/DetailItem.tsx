import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const DetailItem = () => {
  const [itemId, setItemId] = useState("");
  const navigate = useNavigate();
  const params = useParams();

  useEffect(() => {
    if (params.itemId) {
      setItemId(params.itemId);
    }
  }, []);

  const handleUpdateItem = () => {
    navigate(`/update-item/${itemId}`);
  };

  return (
    <div>
      DetailItem
      <button onClick={handleUpdateItem}>수정하기</button>
    </div>
  );
};

export default DetailItem;
