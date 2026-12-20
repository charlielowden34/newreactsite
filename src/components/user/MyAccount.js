import { useEffect, useState } from "react";
import { animated, useReducedMotion, useTransition } from "@react-spring/web";
import logo from "../../logo.webp";
import { useAuth } from "./auth/auth";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPenToSquare } from "@fortawesome/free-solid-svg-icons";
import { AccountChanges } from "./AccountChanges";
import { getDisplayName } from "./userDisplay";
import Reveal from "../../motion/Reveal";
import { snappy } from "../../motion/presets";

const AccountPanels = ({
  tabs,
  activeTab,
  openModal,
  onOpenModal,
  onCloseModal,
  onSaved,
}) => {
  const reducedMotion = useReducedMotion();
  const active = tabs.find((tab) => tab.title === activeTab);
  const transitions = useTransition(active ? [active] : [], {
    keys: (tab) => tab.title,
    initial: { opacity: 1, transform: "translateY(0px)" },
    from: { opacity: 0, transform: "translateY(6px)" },
    enter: { opacity: 1, transform: "translateY(0px)" },
    leave: { opacity: 0, transform: "translateY(-6px)" },
    config: snappy,
    immediate: reducedMotion,
  });

  return (
    <div className="account-panels">
      {transitions((style, { title, data, editable }) => (
        <animated.div
          key={title}
          className="account-panel"
          style={style}
          role="tabpanel"
        >
          <div className="account-panel-head">
            <h2>{title}</h2>
            {editable && (
              <button
                type="button"
                className="account-edit-btn"
                onClick={onOpenModal}
              >
                <FontAwesomeIcon icon={faPenToSquare} />
                Edit details
              </button>
            )}
          </div>

          <ul className="account-list">
            {data.map(({ label, value, id }, index) => (
              <li key={`${id}-${index}`} className="account-row">
                <span className="account-label">{label}</span>
                <p className="account-value">{value}</p>
              </li>
            ))}
          </ul>

          {editable && (
            <AccountChanges
              show={openModal}
              onClose={onCloseModal}
              onSaved={onSaved}
            />
          )}
        </animated.div>
      ))}
    </div>
  );
};

const MyAccount = () => {
  const { user, loading } = useAuth();
  const [openModal, setOpenModal] = useState(false);
  const [saveNotice, setSaveNotice] = useState("");

  const handleOpenModal = () => {
    setSaveNotice("");
    setOpenModal(true);
  };

  const handleSaved = (message) => {
    setOpenModal(false);
    setSaveNotice(message || "Your details were updated.");
  };

  useEffect(() => {
    if (openModal) {
      document.documentElement.classList.add("modal-open");
    } else {
      document.documentElement.classList.remove("modal-open");
    }

    return () => document.documentElement.classList.remove("modal-open");
  }, [openModal]);

  const [activeTab, setActiveTab] = useState("Personal Information");

  if (loading || !user) {
    return (
      <main id="main" className="page-section">
        <div className="container">
          <div className="loading-state" role="status">
            <span className="spinner" aria-hidden="true" />
            Loading...
          </div>
        </div>
      </main>
    );
  }

  const tabs = [
    {
      title: "Personal Information",
      editable: true,
      data: [
        {
          id: user._id,
          label: "First name",
          value: user.firstname,
        },
        {
          id: user._id,
          label: "Last name",
          value: user.lastname,
        },
        {
          id: user._id,
          label: "Email",
          value: (
            <a href={`mailto:${user.email}`} className="account-link">
              {user.email}
            </a>
          ),
        },
        {
          id: user._id,
          label: "Phone",
          value: (
            <a href={`tel:${user.phone}`} className="account-link">
              {user.phone}
            </a>
          ),
        },
        {
          id: user._id,
          label: "Gender",
          value: user.gender,
        },
        {
          id: user._id,
          label: "Date of birth",
          value: new Date(user.dob).toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
          }),
        },
      ],
    },
    {
      title: "Private Information",
      data: [
        {
          id: user._id,
          label: "User id",
          value: user._id,
        },
        {
          id: user._id,
          label: "Account created since",
          value: user.created,
        },
        {
          id: user._id,
          label: "Online status",
          value: user.lastOnline,
        },
      ],
    },
  ];

  return (
    <>
      <title>{`${user.firstname}'s Account`}</title>
      <meta name="description" content={`${user.firstname}'s Account`} />
      <meta
        property="og:title"
        content={`${user.firstname}'s Account | New React Site`}
      />
      <meta property="og:image" content={logo} />
      <main id="main">
        <div className="myaccount-page-section">
          <section className="page-hero">
            <div className="container">
              <Reveal className="page-hero-inner center" y={14}>
                <span className="section-kicker">My account</span>
                <h1>
                  Welcome,{" "}
                  <span className="accent">{getDisplayName(user)}</span>
                </h1>
                <p>
                  Review your details, keep your information up to date, and
                  manage your account preferences.
                </p>
              </Reveal>
            </div>
          </section>

          <div className="page-section">
            <div className="container">
              {saveNotice && (
                <p className="form-status is-success" role="status">
                  {saveNotice}
                </p>
              )}
              <Reveal className="account-card" y={16}>
                <div
                  className="account-tabs"
                  role="tablist"
                  aria-label="Account sections"
                >
                  {tabs.map(({ title }) => (
                    <button
                      key={title}
                      type="button"
                      role="tab"
                      aria-selected={activeTab === title}
                      onClick={() => setActiveTab(title)}
                      className={
                        "account-tab" +
                        (activeTab === title ? " is-active" : "")
                      }
                    >
                      {title}
                    </button>
                  ))}
                </div>

                <AccountPanels
                  tabs={tabs}
                  activeTab={activeTab}
                  openModal={openModal}
                  onOpenModal={handleOpenModal}
                  onCloseModal={() => setOpenModal(false)}
                  onSaved={handleSaved}
                />
              </Reveal>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default MyAccount;
