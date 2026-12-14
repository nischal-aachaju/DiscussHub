import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import Button from "../ui/Button";
import logo from "../../assets/images/logo.png";
import logoText from "../../assets/images/logo_text.png"
export default function Navbar() {
  const { user, logout } = useAuth();
  const [error, setError] = useState("");
  async function handleLogout() {
    setError("");
    try {
      await logout();
    } catch (err) {
      setError(err.message);
    }
  }
  return (
    <header className=" bg-secondary-background">
      <div className="flex items-center justify-between w-full h-16 px-4 mx-auto sm:px-8 md:px-16 lg:px-32 ">
        <Link to="/" className="flex items-center text-xl gap-1 font-bold tracking-tight sm:gap-1.5 text-brand-900">
          <img className="h-6 sm:h-10" src={logo} alt="Discuss Hub logo" /> 
          <img className="h-5 sm:h-6" src={logoText} alt="Discuss Hub" />
        </Link>

        <Link to="/login"><Button className="sm:px-6 ">Get Started</Button> </Link>
        
        {user && <Button variant="outline" onClick={handleLogout}>Log out</Button>}
      </div>
      {error && <p role="alert" className="text-center text-red-700">{error}</p>}
    </header>
  );
}
