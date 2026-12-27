import { useContext } from "react";
import AuthContext from "./authContext";

// Access auth state; throws early when the provider is missing.
export const useAuthContext = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuthContext must be used inside AuthProvider");
  return context;
};
