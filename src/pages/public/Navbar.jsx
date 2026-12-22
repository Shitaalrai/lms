import React, { useContext, useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { FaChevronDown } from "react-icons/fa6";
import { FiBell, FiLogOut, FiMenu, FiMoon, FiUser, FiX } from "react-icons/fi";
import { BsFillGridFill } from "react-icons/bs";
import { AuthContext } from "../../context/AuthContext";
import { getUserRole } from "../../routes/RoleRoute.jsx";
import Button from "../../components/ui/Button";
import Avatar from "../../components/ui/Avatar";
import Logo from "../../components/ui/Logo";
import { useQuery } from "@tanstack/react-query";
import { getAvatar } from "../../lib/mutationQueries/trainer.js";

const navLinks = [
  { label: "Courses", to: "/courses" },
  { label: "Trending", to: "/trending" },
  { label: "Community", to: "/forum" },
  // { label: "Become a Trainer", to: "/become-a-trainer" },
];


const redirectProfile = {
  LEARNER: "/learner/profile",
  TRAINER: "/trainer/profile",
  ADMIN: "/admin",
};

const LoginBtns = () => (
  <>
    <Link to="/auth" state={{ tab: "login" }} className="hidden sm:block">
      <Button
        btnType="secondary"
      >
        Log in
      </Button>
    </Link>
    <Link to="/auth" state={{ tab: "signup" }} className="hidden sm:block">
      <Button
        btnType="primary"
      >
        Sign up for free
      </Button>
    </Link>
  </>
);

const UserMenu = ({ user, logout, hasUnread }) => {
  const [open, setOpen] = useState(false);
  const role = getUserRole(user);
  const { data: avatar,isPending } = useQuery(getAvatar())
  return (
    <>



      <div className="relative">
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="cursor-pointer"
        >
          <div className="flex items-center gap-2.5 rounded-full bg-white py-1 pl-1 pr-3 transition hover:bg-[#F6F7FB]">
            <div className='size-9 shrink-0'>
              {isPending ? (
                <div className='size-9 animate-pulse rounded-full bg-slate-200' />
              ) : avatar ? (
                <img
                  src={avatar}
                  alt={user.name}
                  className='size-9 rounded-full object-cover'
                />
              ) : (
                <Avatar name={user.name} />
              )}
            </div>
            <div className="max-w-[140px] truncate text-[13px] font-semibold text-[#14142B]">
              {user.name}
            </div>
            <FaChevronDown
              size={12}
              className={`shrink-0 text-[#6B6F85] transition-transform duration-200 ${open ? "rotate-180" : ""}`}
            />
          </div>
        </button>

        <div
          className={`absolute right-0 z-10 mt-2 w-64 rounded-lg border border-gray-200 bg-white p-2 shadow-lg transition-all duration-300 ease-out ${open
            ? "pointer-events-auto translate-y-0 scale-100 opacity-100"
            : "pointer-events-none -translate-y-2 scale-95 opacity-0"
            }`}
        >
          <div className="border-b border-gray-200 px-3 pb-3 pt-2">
            <p className="truncate text-sm font-semibold text-gray-900">{user.email}</p>
            <p className="mt-0.5 text-xs font-medium capitalize text-gray-400">
              {role.toLowerCase()}
            </p>
          </div>

          <ul className="mt-2 space-y-1 text-sm font-medium text-gray-700">
            <li>
              <Link
                to={redirectProfile[role] || "/"}
                onClick={() => setOpen(false)}
                className="flex w-full items-center gap-3 rounded-md px-3 py-2 hover:bg-gray-100 hover:text-indigo-600"
              >
                <FiUser size={18} className="shrink-0" />
                <span className="flex-1 text-left">My profile</span>
              </Link>
            </li>
            <li>
              <button
                onClick={() => {
                  setOpen(false);
                  logout();
                }}
                className="flex w-full cursor-pointer items-center gap-3 rounded-md px-3 py-2 text-rose-600 hover:bg-gray-100 hover:text-rose-700"
              >
                <FiLogOut size={18} className="shrink-0" />
                <span className="flex-1 text-left">Log out</span>
              </button>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
};

const Navbar = ({ hasUnread }) => {
  const { user, logout } = useContext(AuthContext);
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const mobileLinkClass = ({ isActive }) =>
    `block rounded-xl px-4 py-3 text-base font-semibold transition-colors duration-200 ${isActive
      ? "bg-blue-50 text-blue-700"
      : "text-gray-600 hover:bg-slate-50 hover:text-gray-900"
    }`;

  return (
    <header className="relative w-full border-b border-slate-200 bg-white">
      <div className="flex h-16 items-center justify-between px-4 sm:px-8 lg:px-16 ">
        <div className="flex min-w-0 items-center gap-10 ">
          <Logo />

          <nav className="hidden items-center gap-6 lg:flex">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `text-sm font-semibold transition-colors hover:text-primary ${isActive ? "text-primary" : "text-slate-600"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          {user ? (
            <UserMenu user={user} logout={logout} hasUnread={hasUnread} />
          ) : (
            <LoginBtns />
          )}

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}

            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-gray-300 text-gray-600 transition-colors duration-200 hover:bg-slate-50 hover:text-gray-900 lg:hidden"
          >
            {menuOpen ? <FiX size={18} /> : <FiMenu size={18} />}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={`absolute left-0 right-0 top-full z-40 overflow-hidden border-b-2 border-slate-200 bg-white shadow-lg transition-all duration-300 ease-out lg:hidden ${menuOpen ? "max-h-[75vh] opacity-100" : "max-h-0 opacity-0"
          }`}
      >
        <div className="flex max-h-[75vh] flex-col gap-1 overflow-y-auto p-3">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={() => setMenuOpen(false)}
              className={mobileLinkClass}
            >
              {link.label}
            </NavLink>
          ))}

          {!user && (
            <div className="mt-2 flex flex-col gap-2 border-t border-gray-200 pt-3 sm:hidden">
              <Link to="/auth" state={{ tab: "login" }} onClick={() => setMenuOpen(false)}>
                <Button
                  btnType="secondary"
                  className="w-full"
                >
                  Log in
                </Button>
              </Link>
              <Link to="/auth" state={{ tab: "signup" }} onClick={() => setMenuOpen(false)}>
                <Button
                  btnType="primary"
                  className="w-full"
                >
                  Sign up for free
                </Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;