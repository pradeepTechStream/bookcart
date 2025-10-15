import react, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "./api";
import Toast from "./Toast";

export default function LoginPage(){
    const[username,setUsername]=useState("");
    const[password,setPassword]=useState("");
    const[error,setError]=useState("");
    const navigate=useNavigate();

    const [toast, setToast] = useState(null);

    const handleLogin=async (e)=>{
        e.preventDefault();
        try{
            const res = await login(username, password);
            localStorage.setItem("token", res.data.token);
            
            if(res.data.token){
                localStorage.setItem("username", username);
                navigate("/books");
                setToast({ message: "Logging successfull", type: "success" });
            }
        }catch(error){
            if (error.response ) {
                setToast({ message: "❌ Something went wrong. Please try again.", type: "Fail." });
            } 
        }
        
    }
    
    return(
        <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h2>Login</h2>
      <form onSubmit={handleLogin} style={{ display: "inline-block" }}>
        <div>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            style={{ marginBottom: "10px", padding: "8px", width: "200px" }}
          />
        </div>
        <div>
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={{ marginBottom: "10px", padding: "8px", width: "200px" }}
          />
        </div>
        <button type="submit" style={{ padding: "8px 16px" }}>
          Login
        </button>
        {error && <p style={{ color: "red" }}>{error}</p>}
      </form>

      {toast && (<Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />)}
    </div>
    );
}