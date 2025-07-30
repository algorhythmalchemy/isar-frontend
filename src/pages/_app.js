import * as React from "react";
import Head from "next/head";
import { AppCacheProvider } from "@mui/material-nextjs/v15-pagesRouter";
import MainLayout from "@/components/MainLayout";
import { Provider } from "react-redux";
import store from "@/store";
import { AuthProvider } from "@/context/AuthContext";
import { SnackbarProvider } from "@/context/SnackBarContext";
import "../../i18n";

export default function MyApp(props) {
  const { Component, pageProps } = props;

  return (
    <AppCacheProvider {...props}>
      <Head>
        <meta name="viewport" content="initial-scale=1, width=device-width" />
      </Head>

      <AuthProvider>
        <SnackbarProvider>
          <Provider store={store}>
            <MainLayout>
              <Component {...pageProps} />
            </MainLayout>
          </Provider>
        </SnackbarProvider>
      </AuthProvider>
    </AppCacheProvider>
  );
}
