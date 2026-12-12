import { useState } from "react";
import Container from "./Container";
import Button from "../ui/Button";

//Link: 
import {Link} from "react-router-dom";
//changes:
//for example <a href="#top"> is changed to <Link to="/">......</Link>
//<Button as="a" href="#login"> gets changed to <Button as={Link} to="/login">......</Button>


const links = [
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how",path:"/how" },
  { label: "Contact", href: "#contact" },
];
export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header
      className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur"
    >
      <Container className="flex items-center justify-between h-16">
        <Link to="/" className="text-xl font-bold text-brand-700">
          CampusHub
        </Link>
        <nav className="items-center hidden gap-6 md:flex">
          {links.map((link) => (
            <Link to={link.path||"*"}
              key={link.href}
              href={link.href}
              className="text-slate-600 hover:text-brand-700"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="items-center hidden gap-3 md:flex">
          <Button as={Link} to="/login" variant="ghost">
            Log in
          </Button>
          <Button as={Link} to="/register">
            Get started
          </Button>
        </div>
        <button
          type="button"
          className="px-4 font-semibold rounded-lg min-h-11 text-slate-700 hover:bg-slate-100 md:hidden"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
        >
          {open ? "Close" : "Menu"}
        </button>
      </Container>
      {open && (
        <div className="bg-white border-t border-slate-200 md:hidden">
          <Container className="flex flex-col gap-1 py-3">
            {links.map((link) => (
              <Link to={link.path||"*"}
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="px-3 py-3 text-base rounded-lg text-slate-700 hover:bg-slate-100"
              >
                {link.label}
              </Link>
            ))}
            <div className="flex flex-col gap-2 mt-2">
              <Button as={Link} to="/login" variant="outline">
                Log in
              </Button>
              <Button as={Link} to="/register">
                Get started
              </Button>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}