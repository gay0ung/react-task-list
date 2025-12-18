import { useNavigate } from "react-router-dom";

const UpdateItem = () => {
  const navigate = useNavigate();

  const goToHome = () => {
    navigate("/");
  };

  return (
    <div>
      UpdateItem
      <button onClick={goToHome}>목록 보기</button>
    </div>
  );
};

export default UpdateItem;
