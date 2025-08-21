import { useGlobalContext } from "@/context/GlobalProvider";
import { Redirect, Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React from "react";

const AuthLayout = () => {
  const { isLoading, isLoggedIn } = useGlobalContext();
  if (!isLoading && isLoggedIn) return <Redirect href="/home" />;
  return (
    <Stack>
      <Stack.Screen
        name="sign-in"
        options={{ headerShown: false, animation: "slide_from_right" }}
      />
      <Stack.Screen
        name="sign-up"
        options={{ headerShown: false, animation: "slide_from_left" }}
      />
      <StatusBar style="auto" />
    </Stack>
  );
};

export default AuthLayout;
