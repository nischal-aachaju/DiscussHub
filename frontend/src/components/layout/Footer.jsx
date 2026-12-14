import Container from "./Container";
import logo from "../../assets/images/logo.png";
import logoText from "../../assets/images/logo_text.png"
import { Link } from "react-router-dom";
const year = new Date().getFullYear();
export default function Footer() {
  return (
    <footer id="contact" className="py-8 bg-secondary-background">
      <Container
        className="flex items-center justify-between gap-2 text-sm text-center text-white sm:flex-row sm:text-left"
      >
        <div className="flex items-center gap-2 ">
          <img className="h-8 sm:h-10" src={logo} alt="Discuss Hub" />
          <div>
            <img className="h-4 sm:h-6" src={logoText} alt="Discuss Hub" />
            <p className="items-start text-start">Conntect with your friends</p>
          </div>
        </div>
        <div className="w-fit">
          <Link to="/TermsAndConditions"> Terms and Conditions</Link>
        </div>
      </Container>
    </footer>
  );
}