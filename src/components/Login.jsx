import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "../firebase";
import { useNavigate } from "react-router-dom";

export default function Login({ setUser }) {
  const navigate = useNavigate();

  const loginWithGoogle = async () => {
    const result = await signInWithPopup(auth, provider);
    setUser(result.user);
    navigate("/builder"); // 👈 NEXT PAGE
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h2>AI Resume Builder</h2>
      <button onClick={loginWithGoogle}>Sign in with Google</button>
    </div>
  );
}
