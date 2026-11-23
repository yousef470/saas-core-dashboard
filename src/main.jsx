import React from "react";
import ReactDOM from "react-dom/client";

import App from "./App";
import "./index.css";

import { ThemeProvider } from "./context/ThemeProvider";
import AuthProvider from "./context/AuthContext";

import { LandingSectionsProvider } from "./context/LandingSectionsProvider";
import { HeroProvider } from "./context/HeroProvider";
import { NavbarProvider } from "./context/NavbarProvider";
import { FeatureProvider } from "./context/FeatureProvider";
import { ShowcaseProvider } from "./context/ShowcaseProvider";
import { StatsProvider } from "./context/StatsProvider";
import { TestimonialsProvider } from "./context/TestimonialsProvider";
import { IntegrationsProvider } from "./context/IntegrationsProvider";
import { FAQProvider } from "./context/FAQProvider";
import { CTAProvider } from "./context/CTAProvider";
import { FooterProvider } from "./context/FooterProvider";

import { Toaster } from "react-hot-toast";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    {" "}
    <ThemeProvider>
      {" "}
      <AuthProvider>
        {" "}
        <LandingSectionsProvider>
          {" "}
          <HeroProvider>
            {" "}
            <NavbarProvider>
              {" "}
              <FeatureProvider>
                {" "}
                <ShowcaseProvider>
                  {" "}
                  <StatsProvider>
                    {" "}
                    <TestimonialsProvider>
                      {" "}
                      <IntegrationsProvider>
                        {" "}
                        <FAQProvider>
                          {" "}
                          <CTAProvider>
                            {" "}
                            <FooterProvider>
                              {" "}
                              <App />{" "}
                            </FooterProvider>{" "}
                          </CTAProvider>{" "}
                        </FAQProvider>{" "}
                      </IntegrationsProvider>{" "}
                    </TestimonialsProvider>{" "}
                  </StatsProvider>{" "}
                </ShowcaseProvider>{" "}
              </FeatureProvider>{" "}
            </NavbarProvider>{" "}
          </HeroProvider>{" "}
        </LandingSectionsProvider>
        
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3000,
          }}
        />
      </AuthProvider>
    </ThemeProvider>
    
  </React.StrictMode>,
);
