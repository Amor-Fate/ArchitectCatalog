import { useState, useEffect, useRef } from "react";
import { AppShell, Burger } from "@mantine/core";
import { Swiper, SwiperSlide } from "swiper/react";
import { Swiper as SwiperType } from "swiper";
import Building from "./components/Building.tsx";
import { useDisclosure, useMediaQuery } from "@mantine/hooks";
import { BCategory, BuildingDisplay } from "./types/interfaces.ts";
import { Mousewheel, Keyboard } from "swiper/modules";
import SocialInfoFooter from "./pages/SocialInfo.tsx";
import { Link, useParams } from "react-router-dom";
import OfficeLocations from "./pages/OfficeLocations.tsx";
import { API_BASE_URL } from "./config/apiConfig";
import ProjectsOverview from "./pages/ProjectsOverview.tsx";
import PartnersOverview from "./pages/PartnersOverview.tsx";
import ServicesOverview from "./pages/ServicesOverview.tsx";
import CustomFurniture from "./pages/CustomFurniture";
import "./client.css";

// Font Awesome (requires: @fortawesome/react-fontawesome + @fortawesome/free-solid-svg-icons)
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPhone } from "@fortawesome/free-solid-svg-icons";

export const Client = ({ showPage }: { showPage: string }) => {
  const enumPages = {
    Offices: "offices",
    Buildings: "buildings",
    Contacts: "contacts",
    ProjectOverview: "project-overview",
    Partners: "partners",
    Services: "services",
    Furniture: "furniture",
  };

  const isSmallScreen = useMediaQuery("(max-width: 768px)");

  const { id } = useParams();
  const [opened, { toggle, close }] = useDisclosure();
  const [showcategories1, setShowCategories1] = useState<Boolean>();
  const [showcategories2, setShowCategories2] = useState<Boolean>();
  const [categories, setCategories] = useState<BCategory[]>();
  const [buildings, setBuildings] = useState<BuildingDisplay[]>();
  const swiperRef = useRef<SwiperType | null>(null);
  const [slidesPerView, setSlidesPerView] = useState(
    window.innerHeight > window.innerWidth ? 2 : 1,
  );

  useEffect(() => {
    populateCategories();
    const handleResize = () => {
      setSlidesPerView(window.innerHeight > window.innerWidth ? 2 : 1);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    populateBuildingsList();
  }, [id]);

  async function populateCategories() {
    const response = await fetch(
      `${API_BASE_URL}/categories/list?activeOnly=true`,
    );
    const data = await response.json();
    setCategories(data);
  }
  async function populateBuildingsList() {
    const response = await fetch(`${API_BASE_URL}/buildings/list/display`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        categoryId: id,
        pageData: {
          pageNumber: 1,
          pageSize: id == null || id === undefined ? 25 : 5000,
        },
      }),
    });
    const data = await response.json();
    setBuildings(data.items);
  }
  const scrollToFirst = () => scrollToSlide(0);
  const scrollToSlide = (index: number) => {
    if (swiperRef.current) swiperRef.current.slideTo(index, 800);
    close();
  };
  const showNavCategories1 = () => {
    setShowCategories1(!showcategories1);
  };
  const showNavCategories2 = () => {
    setShowCategories2(!showcategories2);
  };
  const getBuildingsElements = (buildings: BuildingDisplay[] | undefined) => {
    return (
      <Swiper
        spaceBetween={5}
        slidesPerView={slidesPerView}
        speed={1000}
        mousewheel={true}
        keyboard={{ enabled: true }}
        className="building-element-swipper"
        onBeforeInit={(swiper) => {
          swiperRef.current = swiper;
        }}
        modules={[Mousewheel, Keyboard]}
        direction="vertical"
        resistanceRatio={0}
      >
        {buildings?.map((building) => (
          <SwiperSlide key={building.id}>
            <Building data={building} />
          </SwiperSlide>
        ))}
      </Swiper>
    );
  };
  const getCategoryAccordionContent = (
    showNavCategory: Function,
    name: string,
    type: number,
    isOpen: boolean,
  ) => {
    let content = categories?.filter((x) => x.type === type) || [];
    return (
      <div>
        <div
          className="nav-link nav-link-accordion"
          onClick={() => showNavCategory()}
        >
          {name}
          <span style={{ marginLeft: 8 }}>{isOpen ? "▲" : "▼"}</span>
        </div>
        <div
          className={`accordion-content${isOpen ? " open" : ""}`}
          style={{
            maxHeight: isOpen
              ? `${content.length ? (content.length || 0) * 60 : 0}px`
              : "0",
            overflow: "hidden",
            transition: "max-height 0.3s ease",
          }}
        >
          {content.map((x) => (
            <Link
              className="nav-link nav-link-sublevel"
              to={`/category/${x.id}`}
              onClick={scrollToFirst}
              key={x.id}
            >
              {x.name}
            </Link>
          ))}
        </div>
      </div>
    );
  };

  return (
    <>
      <div className="arch-logo">
        <Link to="/" onClick={scrollToFirst}>
          <img
            src="/AV-LOGO-FULL.svg"
            alt="Atelier Vladimirov"
            className="arch-logo-image"
          />
        </Link>
      </div>

      <div>
        <AppShell
          zIndex={"-1"}
          padding="0px"
          aside={{
            width: opened ? Math.min(window.innerWidth * 0.9, 600) : 55,
            breakpoint: 0,
            collapsed: { mobile: false, desktop: false },
          }}
          style={{
            aside: {
              borderLeft: "1px solid #34495e",
              transition: "width 0.3s ease-in-out",
            },
          }}
        >
          <AppShell.Aside className="aside-style">
            <Burger
              opened={opened}
              onClick={toggle}
              aria-label="Toggle navigation"
              className="aside-burger-style"
            />

            {opened && (
              <div className="aside-menu-style">
                <Link className="nav-link" to="/" onClick={scrollToFirst}>
                  Начало
                </Link>
                <Link
                  className="nav-link cursor-pointer"
                  to="/services"
                  onClick={close}
                >
                  Услуги
                </Link>
                {getCategoryAccordionContent(
                  showNavCategories1,
                  "Архитектура",
                  1,
                  !!showcategories1,
                )}
                {getCategoryAccordionContent(
                  showNavCategories2,
                  "Интериорен дизайн",
                  2,
                  !!showcategories2,
                )}
                <Link
                  className="nav-link cursor-pointer"
                  to="/furniture"
                  onClick={close}
                >
                  Мебели по поръчка
                </Link>
                <Link
                  className="nav-link cursor-pointer"
                  to="/projects"
                  onClick={scrollToFirst}
                >
                  Каталог
                </Link>
                <Link
                  className="nav-link cursor-pointer"
                  to="/partners"
                  onClick={close}
                >
                  Партньори
                </Link>

                <Link
                  className={`nav-link cursor-pointer`}
                  to="/contacts"
                  onClick={close}
                >
                  Контакти
                </Link>

                <Link
                  className="nav-link cursor-pointer"
                  to="/offices"
                  onClick={close}
                >
                  Офиси
                </Link>
              </div>
            )}
            {!opened && isSmallScreen && (
              <div
                style={{
                  position: "absolute",
                  bottom: 16,
                  left: 0,
                  right: 0,
                  display: "flex",
                  justifyContent: "center",
                }}
              >
                <Link
                  to="/contacts"
                  aria-label="Контакти"
                  title="Контакти"
                  className="nav-link cursor-pointer"
                  onClick={scrollToFirst}
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <FontAwesomeIcon icon={faPhone} />
                </Link>
              </div>
            )}
          </AppShell.Aside>

          <AppShell.Main className="whole-screen">
            {(() => {
              switch (showPage) {
                case enumPages.Offices:
                  return <OfficeLocations />;
                case enumPages.Buildings:
                  return getBuildingsElements(buildings);
                case enumPages.Contacts:
                  return <SocialInfoFooter />;
                case enumPages.ProjectOverview:
                  return <ProjectsOverview />;
                case enumPages.Partners:
                  return <PartnersOverview />;
                case enumPages.Furniture:
                  return <CustomFurniture />;
                case enumPages.Services:
                  return <ServicesOverview />;
                default:
                  return null;
              }
            })()}

            {!isSmallScreen && showPage !== enumPages.Contacts && (
              <Link
                to="/contacts"
                className="floating-contact-btn"
                aria-label="Contacts"
                title="Контакти"
                onClick={() => {
                  close();
                  scrollToFirst();
                }}
              >
                <FontAwesomeIcon icon={faPhone} />
              </Link>
            )}
          </AppShell.Main>
        </AppShell>
      </div>
    </>
  );
};
