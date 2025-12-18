import { useNavigate } from "react-router-dom";

const CreateItem = () => {
  const navigate = useNavigate();

  const handleCreateItem = () => {
    navigate("/");
  };

  return (
    <div>
      <button onClick={handleCreateItem}>생성하기</button>
    </div>
  );
};

export default CreateItem;
