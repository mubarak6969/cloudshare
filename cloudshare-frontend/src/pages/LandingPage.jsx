import {
  SignInButton,
  SignUpButton,
  SignedIn,
  SignedOut,
  UserButton,
} from "@clerk/clerk-react";

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 text-white">

      {/* NAVBAR */}
      <nav className="flex items-center justify-between px-8 py-6">
        <h1 className="text-2xl font-bold tracking-wide">
          Cloud<span className="text-blue-500">Share</span>
        </h1>

        <div className="flex items-center gap-4">
          <SignedOut>
            <SignInButton mode="modal">
              <button className="text-gray-300 hover:text-white transition">
                Login
              </button>
            </SignInButton>

            <SignUpButton mode="modal">
              <button className="rounded-lg bg-blue-600 px-4 py-2 font-semibold hover:bg-blue-700 transition">
                Get Started
              </button>
            </SignUpButton>
          </SignedOut>

          <SignedIn>
            <UserButton afterSignOutUrl="/" />
          </SignedIn>
        </div>
      </nav>

      {/* HERO */}
      <section className="flex flex-col items-center text-center px-6 py-24">
        <h2 className="text-4xl md:text-6xl font-extrabold leading-tight">
          Secure File Sharing <br />
          <span className="text-blue-500">Made Simple</span>
        </h2>

        <p className="mt-6 max-w-2xl text-gray-400 text-lg">
          Upload, manage, and share your files securely with private and public
          access.
        </p>

        <div className="mt-10 flex gap-4">
          <SignedOut>
            <SignUpButton mode="modal">
              <button className="rounded-xl bg-blue-600 px-8 py-3 text-lg font-semibold hover:bg-blue-700">
                Start Sharing
              </button>
            </SignUpButton>
          </SignedOut>

          <SignedIn>
            <button className="rounded-xl bg-green-600 px-8 py-3 text-lg font-semibold hover:bg-green-700">
              Go to Dashboard
            </button>
          </SignedIn>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-gray-700 px-8 py-6 text-center text-gray-500">
        © {new Date().getFullYear()} CloudShare. All rights reserved.
      </footer>

    </div>
  );
};

export default LandingPage;
