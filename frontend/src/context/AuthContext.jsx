import { useEffect, useState } from "react";
import { AuthContext } from "./authStore";
import API from "../api/axios";

const DEFAULT_AVATAR =
  "https://cdn-icons-png.flaticon.com/512/149/149071.png";

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user")) || null
  );

  const login = (data) => {
    const storedUser = {
      ...data.user,
      profilePic: data.user.profilePic || DEFAULT_AVATAR,
    };

    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(storedUser));

    setUser(storedUser);
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setUser(null);
  };

  const updateUser = (updatedUser) => {
    const safeUser = {
      ...updatedUser,
      profilePic: updatedUser.profilePic || DEFAULT_AVATAR,
    };

    localStorage.setItem("user", JSON.stringify(safeUser));
    setUser(safeUser);
  };

  useEffect(() => {
    const refreshUser = async () => {
      const token = localStorage.getItem("token");
      if (!token) return;

      try {
        const { data } = await API.get("/users/profile");
        const refreshedUser = {
          ...data.user,
          profilePic: data.user.profilePic || DEFAULT_AVATAR,
        };
        setUser(refreshedUser);
        localStorage.setItem("user", JSON.stringify(refreshedUser));
      } catch {
        // keep existing local state if profile refresh fails
      }
    };

    refreshUser();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        updateUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
