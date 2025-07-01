import * as React from "react";
import Head from "next/head";
import { AppCacheProvider } from "@mui/material-nextjs/v15-pagesRouter";
import MainLayout from "@/components/MainLayout";
import { Provider } from "react-redux";
import store from "@/store";
import { AuthProvider } from "@/context/AuthContext";
import { SnackbarProvider } from "@/context/SnackBarContext";
import { InstituteDetailsProvider } from "@/context/InstituteDetailsContext";

export default function MyApp(props) {
  const { Component, pageProps } = props;

  return (
    <AppCacheProvider {...props}>
      <Head>
        <meta name="viewport" content="initial-scale=1, width=device-width" />
      </Head>
      {/* AuthProvider remains a high-level provider */}
      <AuthProvider>
        {/* 2. Wrap the components that need the data with your new provider */}
        {/*    It MUST be inside AuthProvider because it depends on it. */}
        <InstituteDetailsProvider>
          <SnackbarProvider>
            <Provider store={store}>
              <MainLayout>
                <Component {...pageProps} />
              </MainLayout>
            </Provider>
          </SnackbarProvider>
        </InstituteDetailsProvider>
      </AuthProvider>
    </AppCacheProvider>
  );
}
