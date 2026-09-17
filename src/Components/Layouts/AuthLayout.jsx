import { Outlet } from "react-router";

function AuthLayout() {
  return (
    <div className="min-h-dvh w-full flex items-center justify-center px-4 py-6 sm:px-6">
      <div className="w-full max-w-md rounded-2xl bg-gray-100 p-5 shadow-md sm:p-8">
        <Outlet />
      </div>
    </div>
  );
}

export default AuthLayout;