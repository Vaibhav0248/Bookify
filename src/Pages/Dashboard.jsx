import React from "react";
import { firebaseAuth } from "../Context/Firebase";

const Dashboard = () => {
  const user = firebaseAuth.currentUser;

  const handleSignOut = async () => {
    try {
      await firebaseAuth.signOut();
      console.log("User signed out successfully!");
    } catch (error) {
      console.error("Error signing out:", error.message);
    }
  };

  return (
    <div>
      <h4>Welcome, {user?.email}!</h4>
      <button onClick={handleSignOut}>Sign Out</button>
    </div>
  );
};

export default Dashboard;
