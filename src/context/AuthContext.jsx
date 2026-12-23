
import { createContext, useContext, useState, useEffect } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { doc, onSnapshot } from "firebase/firestore";
import { auth, db } from "../services/firebase";
import { registerUser, loginUser, logoutUser, resetPassword } from "../services/authService";

const AuthContext = createContext(null);

function getUserData(firebaseUser) {
  if (!firebaseUser) return null;
  return {
    uid: firebaseUser.uid,
    displayName: firebaseUser.displayName,
    email: firebaseUser.email,
    emailVerified: firebaseUser.emailVerified,
    photoURL: firebaseUser.photoURL,
    metadata: {
      creationTime: firebaseUser.metadata.creationTime,
      lastSignInTime: firebaseUser.metadata.lastSignInTime,
    },
  };
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [adminRole, setAdminRole] = useState(null);

  const isAdmin = !!user && adminRole?.uid === user.uid && adminRole.isAdmin;
  const adminLoading = !!user && adminRole?.uid !== user.uid;

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(getUserData(currentUser));
      setAdminRole((previous) =>
        previous?.uid === currentUser?.uid ? previous : null
      );
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    if (!user?.uid) return;
    const uid = user.uid;
    let active = true;

    const unsubscribe = onSnapshot(
      doc(db, "admins", uid),
      (snapshot) => {
        if (!active) return;
        const data = snapshot.data();
        setAdminRole({
          uid,
          isAdmin: snapshot.exists() && data.role === "admin" && data.isActive === true,
        });
      },
      () => {
        if (active) setAdminRole({ uid, isAdmin: false });
      }
    );

    return () => {
      active = false;
      unsubscribe();
    };
  }, [user?.uid]);

  async function signup(name, email, password) {
    const newUser = await registerUser(name, email, password);
    setUser(getUserData(newUser));
    return newUser;
  }

  async function login(email, password) {
    const loggedInUser = await loginUser(email, password);
    setUser(getUserData(loggedInUser));
    return loggedInUser;
  }

  async function logout() {
    await logoutUser();
    setUser(null);
    setAdminRole(null);
  }

  async function forgotPassword(email) {
    await resetPassword(email);
  }

  return (
    <AuthContext.Provider value={{
      user, loading, isAdmin, adminLoading,
      signup, login, logout, forgotPassword,
      isAuthenticated: !!user,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider");
  return context;
}
