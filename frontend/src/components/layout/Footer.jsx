// import Container from "./Container";
// import logo from "../../assets/images/logo.png";
// import logoText from "../../assets/images/logo_text.png"
// import { Link } from "react-router-dom";
// const year = new Date().getFullYear();
// export default function Footer() {
//   return (
//     <footer id="contact" className="footer-shell py-8">
//       <Container
//         className="flex items-center justify-between gap-2 text-sm text-center text-white sm:flex-row sm:text-left"
//       >
//         <div className="flex items-center gap-2 ">
//           <img className="h-8 sm:h-10" src={logo} alt="Discuss Hub" />
//           <div>
//             <img className="h-4 sm:h-6" src={logoText} alt="Discuss Hub" />
//             <p className="items-start text-start">Conntect with your friends</p>
//           </div>
//         </div>
//         <div className="w-fit">
//           <Link to="/TermsAndConditions"> Terms and Conditions</Link>
//         </div>
//       </Container>
//     </footer>
//   );
// }

import { Link } from "react-router-dom";
import logoDark from "../../assets/images/logo.png";
import logo from "../../assets/images/logo_dark.png";
import logoTextDark from "../../assets/images/logo_text.png";
import logoText from "../../assets/images/logo_text_dark.png";

const columns = [
  {
    title: "Product",
    links: [
      { label: "Features", to: "/#features" },
      { label: "How it works", to: "/#how-it-works" },
      { label: "Admin tools", to: "/#features" },
    ],
  },
  {
    title: "Account",
    links: [
      { label: "Log in", to: "/login" },
      { label: "Create account", to: "/register" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Terms and Conditions", to: "/terms" },
      { label: "Privacy and Security", to: "/privacy" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-col gap-10 md:flex-row md:justify-between">
          {/* Logo and description */}
          <div className="max-w-xs">
            <Link to="/" aria-label="Discuss Hub" className="inline-flex items-center gap-2">
              <img src={logo} alt="" className="h-8 w-8 object-contain dark:hidden" />
              <img src={logoDark} alt="" className="hidden h-8 w-8 object-contain dark:block" />
              <img src={logoText} alt="" className="h-7 w-auto dark:hidden" />
              <img src={logoTextDark} alt="" className="hidden h-7 w-auto dark:block" />
            </Link>
            <p className="mt-3 text-sm leading-6 text-content-muted">
              Voice rooms, a shared whiteboard and group chat for every community.
            </p>
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:gap-16">
            {columns.map(({ title, links }) => (
              <nav key={title} aria-label={title}>
                <h3 className="text-sm font-semibold text-content">{title}</h3>
                <ul className="mt-3 space-y-3">
                  {links.map(({ label, to }) => (
                    <li key={label}>
                      <Link
                        to={to}
                        className="text-sm text-content-secondary transition-colors hover:text-content"
                      >
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <p className="mt-10 border-t border-line pt-6 text-sm text-content-muted">
          © {new Date().getFullYear()} Discuss Hub. All rights reserved.
        </p>
      </div>
    </footer>
  );
}