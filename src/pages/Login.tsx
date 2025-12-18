import { useNavigate } from "react-router-dom";
const Login = () => {
  const navigate = useNavigate();

  const login = () => {
    navigate("/");
  };

  return (
    <div>
      <button onClick={login}>로그인 하기</button>
    </div>
  );
};

export default Login;
