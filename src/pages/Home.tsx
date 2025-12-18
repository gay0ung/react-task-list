import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  const handleCreateItem = () => {
    navigate("/create-item");
  };

  return (
    <div>
      <button onClick={handleCreateItem}>할일 생성하기</button>
    </div>
  );
};

export default Home;
