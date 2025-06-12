import React, { useState } from "react";
import { AuthContext } from "./AuthContext";
import { createUserWithEmailAndPassword, signInWithPopup } from "firebase/auth";
import { auth } from "../firebase/firebase.init";

const AuthProvider = ({ children }) => {
                const [loading, setLoading] = useState(true);

  const createUser = (email, password) => {
                setLoading(true)
    return createUserWithEmailAndPassword(auth, email, password);
  };
  const login=(email,password)=>{
                setLoading(true)
                return signInWithPopup(auth,email,password)
  }

  const authInfo = {
    loading,
    setLoading,
    createUser,
    login
  };
  return <AuthContext value={authInfo}>{children}</AuthContext>;
};

export default AuthProvider;
