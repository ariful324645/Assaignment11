import React, { useState } from "react";
import { AuthContext } from "./AuthContext";
import { createUserWithEmailAndPassword, GoogleAuthProvider, signInWithEmailAndPassword, signInWithPopup,  } from "firebase/auth";
import { auth } from "../firebase/firebase.init";
const provider=new GoogleAuthProvider()

const AuthProvider = ({ children }) => {
                const [loading, setLoading] = useState(true);

  const createUser = (email, password) => {
                setLoading(true)
    return createUserWithEmailAndPassword(auth, email, password);
  };
  const login=(email,password)=>{
                setLoading(true)
                return signInWithEmailAndPassword(auth,email,password)
  }
  const google=()=>{
                setLoading(true)
                return signInWithPopup(auth, provider);
  }

  const authInfo = {
    loading,
    setLoading,
    createUser,
    login,
    google
  };
  return <AuthContext value={authInfo}>{children}</AuthContext>;
};

export default AuthProvider;
