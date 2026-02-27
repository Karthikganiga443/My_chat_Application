import { Chrome } from "lucide-react";
import Link from "next/link";

const SocialAuth = () => {
  return (
    <>
      {/* Divider */}
      <div className="relative my-6">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-slate-200"></div>
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-white px-3 text-slate-400">Or continue with</span>
        </div>
      </div>

      {/* Social Auth */}
      <div className="grid grid-cols-1 gap-3">
        <Link
          href={`${process.env.NEXT_PUBLIC_BACKEND_URL}/auth/v1/google`}
          className="flex items-center justify-center py-2 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors"
        >
          <Chrome className="h-5 w-5 text-[#4285F4]" fill="currentColor" />
          <span className="ml-2 text-sm font-medium">Google</span>
        </Link>
      </div>
    </>
  );
};

export default SocialAuth;
