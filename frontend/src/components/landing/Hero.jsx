import { Link } from "react-router-dom";
import Container from "../layout/Container";
import Button from "../ui/Button";
export default function Hero() {
  return (
    <section
      id="top"
      className="flex h-[calc(100dvh-4rem)] items-center overflow-hidden bg-linear-to-br from-primary-background to-[#141a24] px-4 text-white sm:px-6"
    >
      <div className="flex flex-col items-center w-full max-w-6xl gap-5 mx-auto lg:flex-row lg:justify-between lg:gap-12">

        <div className="w-full text-center lg:max-w-xl lg:text-left">
          <h1 className="text-2xl font-black leading-tight sm:text-4xl lg:text-5xl">
            Your groups. <br />
            Your Conversations. <br />
            One Place.
          </h1>
          <p className="max-w-md mx-auto mt-3 text-xs text-gray-300 sm:text-base lg:mx-0">
            Discuss Hub brings multiple communities into one focused space --
            create a group, invite members, and jump into voice discussions
            instantly.
          </p>
        </div>

        <div className="w-full max-w-md rounded-3xl border border-white/10 bg-[#0d1017] p-3 sm:p-6 lg:shrink-0">
          <h2 className="mb-3 text-xs font-semibold tracking-widest text-gray-400 uppercase">
            Groups
          </h2>

          <div className="space-y-2 sm:space-y-3">
            <div className="flex items-center gap-3 rounded-2xl bg-[#161a23] p-2.5 sm:p-4">
              <div className="flex items-center justify-center text-xs font-bold text-white bg-blue-500 rounded-full h-9 w-9 shrink-0 sm:h-10 sm:w-10">
                DC
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold truncate sm:text-base">Design Circle</p>
                <p className="text-xs text-gray-400">12 members</p>
              </div>
              <span className="text-gray-500">›</span>
            </div>

            <div className="flex items-center gap-3 rounded-2xl bg-[#161a23] p-2.5 sm:p-4">
              <div className="flex items-center justify-center text-xs font-bold text-white rounded-full h-9 w-9 shrink-0 sm:h-10 sm:w-10">
                DN
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold truncate sm:text-base">Developers Nepal</p>
                <p className="text-xs text-gray-400">28 members</p>
              </div>
              <span className="text-gray-500">›</span>
            </div>

            <div className="flex items-center gap-3 rounded-2xl bg-[#161a23] p-2.5 sm:p-4">
              <div className="flex items-center justify-center text-xs font-bold text-white rounded-full h-9 w-9 shrink-0 sm:h-10 sm:w-10">
                SR
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold truncate sm:text-base">Study Room</p>
                <p className="text-xs text-gray-400">8 members</p>
              </div>
              <span className="text-gray-500">›</span>
            </div>
          </div>

          <p className="hidden mt-4 text-xs text-gray-400 sm:block">
            Secure access with optional two-factor authentication.
          </p>
        </div>

      </div>
    </section>
  );
}

