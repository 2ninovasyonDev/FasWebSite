
import { useEffect, useState } from "react";
import { FaAngleDown, FaAngleLeft } from "react-icons/fa";
import BrandLogo from "../../../Ui/Logo/BrandLogo";
import { Link } from "react-router-dom";

const HomeHeaderTwo = ({ logoSrc }: any) => {



  const [isActive, setIsActive] = useState<boolean>(false);
  const [subMenuArray, setSubMenuArray] = useState<string[]>([]);
  const [subMenuTextArray, setSubMenuTextArray] = useState<string[]>([]);
  const [scrollClassName, setScrollClassName] = useState<string>("");

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setScrollClassName("sticky-menu");
      } else {
        setScrollClassName("");
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);


  const menuMainClickHandler = (e: React.MouseEvent<HTMLElement>) => {
    if (typeof window !== "undefined" && window.innerWidth <= 991) {
      const target = e.target as HTMLElement;
      const hasChildren = target.closest(".nav-item-has-children") as HTMLElement | null;

      if (hasChildren) {
        e.preventDefault();

        const subMenu = hasChildren.querySelector(":scope > .sub-menu") as HTMLElement | null;
        const dropTrigger = hasChildren.querySelector(":scope > .drop-trigger") as HTMLElement | null;

        if (subMenu && dropTrigger) {
          // Store submenu ID and text
          const submenuId = subMenu.id;
          const menuTitle = dropTrigger.textContent || "";

          // Activate the submenu
          setSubMenuArray((prev) => [...prev, submenuId]);
          setSubMenuTextArray((prev) => [...prev, menuTitle]);

          subMenu.classList.add("active");
          subMenu.style.animation = "slideLeft 0.5s ease forwards";

          const titleElement = document.querySelector(".current-menu-title") as HTMLElement | null;
          if (titleElement) titleElement.innerHTML = menuTitle;

          const mobileMenuHead = document.querySelector(".mobile-menu-head") as HTMLElement | null;
          if (mobileMenuHead) mobileMenuHead.classList.add("active");
        }
      }
    }
  };

  const goBackClickHandler = () => {
    const lastItem = subMenuArray.slice(-1)[0];
    const lastItemText = subMenuTextArray.slice(-2)[0];

    setSubMenuArray((prev) => prev.slice(0, -1));
    setSubMenuTextArray((prev) => prev.slice(0, -1));

    if (lastItem) {
      const element = document.getElementById(lastItem);
      if (element && !element.classList.contains("nav-item-has-children")) {
        element.style.animation = "slideRight 0.5s ease forwards";
        const titleElement = document.querySelector(".current-menu-title") as HTMLElement | null;
        if (titleElement) titleElement.innerHTML = lastItemText;

        setTimeout(() => {
          element.classList.remove("active");
        }, 300);
      } else {
        const goBack = document.querySelector(".go-back") as HTMLElement | null;
        if (goBack) goBack.classList.remove("active");
      }
    }

    if (subMenuArray.length === 1) {
      const mobileMenuHead = document.querySelector(".mobile-menu-head") as HTMLElement | null;
      if (mobileMenuHead) mobileMenuHead.classList.remove("active");
    }
  };

  const menuTriggerClickHandler = () => {
    toggleMenu();
  };

  const closeMenuClickHandler = () => {
    toggleMenu();
    document.querySelectorAll(".sub-menu").forEach((submenu) => {
      submenu.classList.remove("active");
      (submenu as HTMLElement).style.animation = "";
    });

    const goBack = document.querySelector(".go-back") as HTMLElement | null;
    if (goBack) goBack.classList.remove("active");
  };



  const toggleMenu = () => {
    setIsActive((prev) => !prev);
    const overlay = document.querySelector(".menu-overlay");
    overlay?.classList.toggle("active");
  };


  useEffect(() => {
    const handleResize = () => {
      if (typeof window !== "undefined" && window.innerWidth > 991 && isActive) {
        toggleMenu();
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [isActive]);


  return (
    <header
      className={`site-header  zubuz-header-section bg-white ${scrollClassName}`}
      id="sticky-menu "
    >
      <div className="container">
        <nav className="navbar site-navbar">
          <BrandLogo imageSrc={logoSrc} />
          <div className="menu-block-wrapper">
            <div className="menu-overlay"></div>
            <nav
              className={`menu-block ${isActive ? "active" : ""}`}
              id="append-menu-header"
            >
              <div className="mobile-menu-head">
                <div className="go-back" onClick={goBackClickHandler}>
                  <FaAngleLeft />
                </div>
                <div className="current-menu-title"></div>
                <div
                  className="mobile-menu-close"
                  onClick={closeMenuClickHandler}
                >
                  {" "}
                  &times;
                </div>
              </div>
              <ul className="site-menu-main" onClick={menuMainClickHandler}>
                <li className="nav-item nav-item-has-children">
                  <Link to="" className="nav-link-item drop-trigger">
                    Demolar{" "}
                    <i>
                      <FaAngleDown />
                    </i>
                  </Link>
                  <ul className="sub-menu" id="submenu-1">
                    <li className="sub-menu--item">
                      <Link to="/">
                        <span className="menu-item-text">Finans Uygulaması</span>
                      </Link>
                    </li>
                    <li className="sub-menu--item">
                      <Link to="/home-2">
                        <span className="menu-item-text">CRM Platformu</span>
                      </Link>
                    </li>
                    <li className="sub-menu--item">
                      <Link to="/home-3">
                        <span className="menu-item-text">SaaS Girişimi</span>
                      </Link>
                    </li>
                  </ul>
                </li>
                <li className="nav-item">
                  <Link to="/hakkimizda" className="nav-link-item">
                    Hakkımızda
                  </Link>
                </li>
                <li className="nav-item nav-item-has-children">
                  <Link to="" className="nav-link-item drop-trigger">
                    Sayfalar{" "}
                    <i>
                      <FaAngleDown />
                    </i>
                  </Link>
                  <ul className="sub-menu" id="submenu-2">
                    <li className="sub-menu--item">
                      <Link to="/hakkimizda">
                        <span className="menu-item-text">Hakkımızda</span>
                      </Link>
                    </li>
                    <li className="sub-menu--item">
                      <Link to="/denetim-araclari">
                        <span className="menu-item-text" style={{ whiteSpace: 'nowrap' }}>Denetim Araçları</span>
                      </Link>
                    </li>
                    <li className="sub-menu--item nav-item-has-children">
                      <Link to="" data-menu-get="h3" className="drop-trigger">
                        Makaleler{" "}
                        <i>
                          <FaAngleDown />
                        </i>
                      </Link>
                      <ul className="sub-menu shape-none" id="submenu-3">
                        <li className="sub-menu--item">
                          <Link to="/makaleler">
                            <span className="menu-item-text">Makalelerimiz</span>
                          </Link>
                        </li>
                      </ul>
                    </li>
                    <li className="sub-menu--item nav-item-has-children">
                      <Link to="" data-menu-get="h3" className="drop-trigger">
                        Hizmetler
                        <i>
                          <FaAngleDown />
                        </i>
                      </Link>
                      <ul className="sub-menu shape-none" id="submenu-4">
                        <li className="sub-menu--item">
                          <Link to="/hizmetler">
                            <span className="menu-item-text">Hizmetler</span>
                          </Link>
                        </li>
                        <li className="sub-menu--item">
                          <Link to="/hizmet-detay">
                            <span className="menu-item-text">Hizmet Detay</span>
                          </Link>
                        </li>
                      </ul>
                    </li>
                    <li className="sub-menu--item nav-item-has-children">
                      <Link to="" data-menu-get="h3" className="drop-trigger">
                        Ekip
                        <i>
                          <FaAngleDown />
                        </i>
                      </Link>
                      <ul className="sub-menu shape-none" id="submenu-5">
                        <li className="sub-menu--item">
                          <Link to="/ekip">
                            <span className="menu-item-text">Ekip</span>
                          </Link>
                        </li>
                        <li className="sub-menu--item">
                          <Link to="/ekip-detay">
                            <span className="menu-item-text">Ekip Detay</span>
                          </Link>
                        </li>
                      </ul>
                    </li>
                    <li className="sub-menu--item nav-item-has-children">
                      <Link to="" data-menu-get="h3" className="drop-trigger">
                        Portfolyo
                        <i>
                          <FaAngleDown />
                        </i>
                      </Link>
                      <ul className="sub-menu shape-none" id="submenu-7">
                        <li className="sub-menu--item">
                          <Link to="/portfolyo">
                            <span className="menu-item-text">Portfolyo</span>
                          </Link>
                        </li>
                        <li className="sub-menu--item">
                          <Link to="/portfolyo-klasik">
                            <span className="menu-item-text">
                              Portfolyo Klasik
                            </span>
                          </Link>
                        </li>
                        <li className="sub-menu--item">
                          <Link to="/portfolyo-detay">
                            <span className="menu-item-text">Portfolyo Detay</span>
                          </Link>
                        </li>
                      </ul>
                    </li>
                    <li className="sub-menu--item nav-item-has-children">
                      <Link to="" data-menu-get="h3" className="drop-trigger">
                        Araçlar
                        <i>
                          <FaAngleDown />
                        </i>
                      </Link>
                      <ul className="sub-menu shape-none" id="submenu-8">
                        <li className="sub-menu--item">
                          <Link to="/sss">
                            <span className="menu-item-text">SSS</span>
                          </Link>
                        </li>
                        <li className="sub-menu--item">
                          <Link to="/errors-404">
                            <span className="menu-item-text">Hata 404</span>
                          </Link>
                        </li>
                        <li className="sub-menu--item">
                          <Link to="/entegrasyonlar">
                            <span className="menu-item-text">Entegrasyonlar</span>
                          </Link>
                        </li>
                        <li className="sub-menu--item">
                          <Link to="/referanslar">
                            <span className="menu-item-text">Referanslar</span>
                          </Link>
                        </li>
                      </ul>
                    </li>
                  </ul>
                </li>
                <li className="nav-item nav-item-has-children">
                  <Link to="" className="nav-link-item drop-trigger">
                    Makaleler{" "}
                    <i>
                      <FaAngleDown />
                    </i>
                  </Link>
                  <ul className="sub-menu" id="submenu-10">
                    <li className="sub-menu--item">
                      <Link to="/makaleler">
                        <span className="menu-item-text">Makalelerimiz</span>
                      </Link>
                    </li>
                  </ul>
                </li>
                <li className="nav-item">
                  <Link to="/iletisim" className="nav-link-item">
                    İletişim
                  </Link>
                </li>
              </ul>
            </nav>
          </div>

          <div className="header-btn header-btn-l1 ms-auto d-none d-xs-inline-flex">
            <div className="zubuz-header-btn-wrap">
              <Link className="zubuz-login-btn" to="/sign-in">
                Login
              </Link>
            </div>
            <Link
              className="zubuz-default-btn zubuz-header-btn pill"
              to="/contact-us"
            >
              <span>Get Started</span>
            </Link>
          </div>
          <div
            className="mobile-menu-trigger light"
            onClick={menuTriggerClickHandler}
          >
            <span></span>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default HomeHeaderTwo;
