import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./index.css";

import BuildingCategories from "./admin/BuildingCategories.tsx";
import Statuses from "./admin/Statuses.tsx";
import Home from "./admin/Home.tsx";
import Layout from "./admin/Layout.tsx";
import BuildingList from "./admin/BuildingList.tsx";
import BuildingEdit from "./admin/BuildingEdit.tsx";
import ContactInfo from "./admin/ContactInfo.tsx";
import OfficeLocationEdit from "./admin/OfficeLocationEdit.tsx";

import { MantineProvider } from "@mantine/core";
import "@mantine/core/styles.css";
import { Client } from "./client.tsx";
import LogIn from "./admin/LogInPage.tsx";
import Furnitures from "./admin/Furnitures.tsx";
import Partners from "./admin/Partners.tsx";
import Services from "./admin/Services.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <MantineProvider>
        <Layout>
          <Routes>
            <Route path="/admin" element={<Home />} />
            <Route path="/admin/login" element={<LogIn />} />
            <Route path="/admin/building/list" element={<BuildingList />} />
            <Route path="/admin/building/:id" element={<BuildingEdit />} />
            <Route path="/admin/categories" element={<BuildingCategories />} />
            <Route path="/admin/statuses" element={<Statuses />} />
            <Route path="/admin/contacts" element={<ContactInfo />} />
            <Route path="/admin/offices" element={<OfficeLocationEdit />} />
            <Route path="/admin/furnitures" element={<Furnitures />} />
            <Route path="/admin/partners" element={<Partners />} />
            <Route path="/admin/services" element={<Services />} />
            <Route
              path="/category/:id"
              element={<Client showPage={"buildings"} />}
            />
            <Route path="/" element={<Client showPage={"buildings"} />} />
            <Route path="/offices" element={<Client showPage={"offices"} />} />
            <Route
              path="/contacts"
              element={<Client showPage={"contacts"} />}
            />
            <Route
              path="/projects"
              element={<Client showPage={"project-overview"} />}
            />
            <Route
              path="/projects/:buildingId"
              element={<Client showPage={"project-overview"} />}
            />
            <Route path="/partners" element={<Client showPage="partners" />} />
            <Route
              path="/partners/:partnerId"
              element={<Client showPage="partners" />}
            />
            <Route
              path="/furniture"
              element={<Client showPage="furniture" />}
            />
            <Route path="/services" element={<Client showPage="services" />} />
            <Route
              path="/services/:serviceId"
              element={<Client showPage="services" />}
            />
            <Route path="*" element={<Client showPage={"buildings"} />} />
          </Routes>
        </Layout>
      </MantineProvider>
    </BrowserRouter>
  </StrictMode>,
);
