import React, { createContext, useContext, useState, useEffect } from "react";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from "firebase/auth";
import { auth, db } from "../firebase";
import { doc, setDoc } from "firebase/firestore";
export interface User {
  uid: string;
  email: string;
  token: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        const token = await currentUser.getIdToken();
        setUser({
          uid: currentUser.uid,
          email: currentUser.email || "",
          token,
        });

        localStorage.setItem("authToken", token);
        localStorage.setItem("userEmail", currentUser.email || "");
        localStorage.setItem("userId", currentUser.uid);
      } else {
        setUser(null);
        localStorage.removeItem("authToken");
        localStorage.removeItem("userEmail");
        localStorage.removeItem("userId");
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const register = async (email: string, password: string) => {
    try {
      const result = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );
      const token = await result.user.getIdToken();

      await setDoc(doc(db, "users", result.user.uid), {
        email: email,
        uid: result.user.uid,
        createdAt: new Date(),
      });

      setUser({
        uid: result.user.uid,
        email,
        token,
      });

      localStorage.setItem("authToken", token);
      localStorage.setItem("userEmail", email);
      localStorage.setItem("userId", result.user.uid);
    } catch (error: any) {
      if (error.code === "auth/email-already-in-use") {
        throw new Error("Bu email allaqachon ro'yxatdan o'tgan!");
      } else if (error.code === "auth/weak-password") {
        throw new Error(
          "Parol juda oson! Hech bo'lmaganda 6 ta belgidan iborat bo'lsin."
        );
      }
      throw error;
    }
  };

  const login = async (email: string, password: string) => {
    try {
      const result = await signInWithEmailAndPassword(auth, email, password);
      const token = await result.user.getIdToken();

      setUser({
        uid: result.user.uid,
        email: result.user.email || "",
        token,
      });

      localStorage.setItem("authToken", token);
      localStorage.setItem("userEmail", result.user.email || "");
      localStorage.setItem("userId", result.user.uid);
    } catch (error: any) {
      if (error.code === "auth/user-not-found") {
        throw new Error("Foydalanuvchi topilmadi!");
      } else if (error.code === "auth/wrong-password") {
        throw new Error("Parol noto'g'ri!");
      }
      throw error;
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
      setUser(null);
      localStorage.removeItem("authToken");
      localStorage.removeItem("userEmail");
      localStorage.removeItem("userId");
    } catch (error: any) {
      throw error;
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
};
