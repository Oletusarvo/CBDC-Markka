import { LogIn, User, UserPlus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "../components/button";
import { useSession } from "@cbdc-markka/utils-react";
import { AppIcon } from "../components/app-icon";

/** Renders a minimal, centered entry point. Written by Copilot. */
export function HomeScreen() {
  const navigate = useNavigate();
  const { status } = useSession();

  return (
    <main className='relative flex flex-col gap-8 flex-1 items-center justify-center overflow-hidden bg-linear-to-br from-slate-50 via-indigo-50 to-cyan-100 px-6 py-10'>
      <div
        aria-hidden='true'
        className='pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-indigo-300/30 blur-3xl'
      />
      <div
        aria-hidden='true'
        className='pointer-events-none absolute -bottom-28 -right-20 h-80 w-80 rounded-full bg-cyan-300/30 blur-3xl'
      />

      <div className='relative w-full max-w-sm rounded-3xl border border-white/70 bg-white/75 p-6 shadow-xl shadow-indigo-950/10 backdrop-blur-xl sm:p-8 flex flex-col gap-8'>
        <div className='flex flex-col gap-3 items-center'>
          <AppIcon />
          <h1 className='text-gray-900 font-semibold text-2xl'>CBDC-Markka</h1>
        </div>

        <div className='flex flex-col gap-3'>
          {status === "unauthenticated" ? (
            <>
              <Button
                onClick={() => navigate("/login")}
                fullWidth
                type='button'
                variant='outlined'
                rounded
              >
                <LogIn color='var(--color-primary)' size='1rem' />
                Log In
              </Button>
              <Button
                color='primary-pretty'
                onClick={() => navigate("/register")}
                fullWidth
                type='button'
                rounded
                shadow
              >
                <UserPlus color='white' size='1rem' />
                <span className='text-nowrap'>Create Account</span>
              </Button>
            </>
          ) : (
            <Button
              onClick={() => navigate("/auth/overview")}
              color='primary-pretty'
              fullWidth
              type='button'
              variant='contained'
              rounded
              shadow
            >
              <User color='white' size='1rem' /> Show your account
            </Button>
          )}
        </div>
      </div>
    </main>
  );
}
