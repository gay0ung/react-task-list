import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  const handleCreateItem = () => {
    navigate("/create-item");
  };

  const selectItem = (id: string) => {
    if (!id) {
      return;
    }
    navigate(`/item/${id}`);
  };

  return (
    <div>
      <button onClick={handleCreateItem}>할일 생성하기</button>
      <ul>
        <li
          onClick={() => {
            selectItem("1234567");
          }}
        >
          <p>리액트 라우터 설정하기</p>
        </li>
      </ul>
    </div>
  );
};

export default Home;
