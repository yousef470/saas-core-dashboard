import { useState } from "react";
import useNavbar from "../hooks/useNavbar";
import useTheme from "../hooks/useTheme";

import NavbarHeader from "../components/landing-customizer/navbar-management/NavbarHeader";
import NavbarGeneralSettings from "../components/landing-customizer/navbar-management/NavbarGeneralSettings";
import NavbarLinksTable from "../components/landing-customizer/navbar-management/NavbarLinksTable";
import NavbarAuthControls from "../components/landing-customizer/navbar-management/NavbarAuthControls";
import NavbarUserActions from "../components/landing-customizer/navbar-management/NavbarUserActions";
import NavbarLinkModal from "../components/landing-customizer/navbar-management/NavbarLinkModal";

export default function NavbarManagement() {
  const { navbar, updateNavbar, resetNavbar } = useNavbar();
  const { t } = useTheme();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingLink, setEditingLink] = useState(null);

  if (!navbar) return null;

  const m = t?.navbarManagement || {};

  const translationOptions = [
    {
      value: "",
      label: m.customNoTranslation || "Custom / No Translation",
    },
    { value: "features", label: m.features || "Features" },
    { value: "pricing", label: m.pricing || "Pricing" },
    { value: "faq", label: m.faq || "FAQ" },
    { value: "liveDemo", label: m.liveDemo || "Live Demo" },
    { value: "buyNow", label: m.buyNow || "Buy Now" },
    { value: "showcase", label: m.showcase || "Showcase" },
  ];

  const handleOpenAddModal = () => {
    setEditingLink({
      id: crypto.randomUUID(),
      label: "",
      href: "#",
      enabled: true,
      translationKey: "",
    });

    setIsModalOpen(true);
  };

  const handleOpenEditModal = (link) => {
    setEditingLink({ ...link });
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingLink(null);
  };

  const handleSaveLink = (e) => {
    e.preventDefault();
    if (!editingLink) return;

    const exists = navbar.links.some(
      (link) => link.id === editingLink.id
    );

    if (exists) {
      updateNavbar({
        links: navbar.links.map((link) =>
          link.id === editingLink.id ? editingLink : link
        ),
      });
    } else {
      updateNavbar({
        links: [...navbar.links, editingLink],
      });
    }

    handleCloseModal();
  };

  const deleteLink = (id) => {
    updateNavbar({
      links: navbar.links.filter((link) => link.id !== id),
    });
  };

  const moveLink = (index, direction) => {
    const newLinks = [...navbar.links];

    const targetIndex =
      direction === "up" ? index - 1 : index + 1;

    if (
      targetIndex < 0 ||
      targetIndex >= newLinks.length
    ) {
      return;
    }

    [newLinks[index], newLinks[targetIndex]] = [
      newLinks[targetIndex],
      newLinks[index],
    ];

    updateNavbar({ links: newLinks });
  };

  return (
    <>
      <div
        className="
          mx-auto w-full max-w-6xl min-w-0
          space-y-5
          overflow-x-hidden
          p-0
          sm:space-y-6 sm:p-2
          md:space-y-8 md:p-4
        "
      >
        <div className="min-w-0 max-w-full">
          <NavbarHeader
            m={m}
            onReset={resetNavbar}
          />
        </div>

        <div className="min-w-0 max-w-full">
          <NavbarGeneralSettings
            navbar={navbar}
            updateNavbar={updateNavbar}
            m={m}
          />
        </div>

        <div className="min-w-0 max-w-full">
          <NavbarLinksTable
            links={navbar.links}
            m={m}
            onOpenAddModal={handleOpenAddModal}
            onOpenEditModal={handleOpenEditModal}
            onDeleteLink={deleteLink}
            onMoveLink={moveLink}
          />
        </div>

        <div className="min-w-0 max-w-full">
          <NavbarAuthControls
            navbar={navbar}
            updateNavbar={updateNavbar}
            m={m}
          />
        </div>

        <div className="min-w-0 max-w-full">
          <NavbarUserActions
            navbar={navbar}
            updateNavbar={updateNavbar}
            m={m}
          />
        </div>
      </div>

      <NavbarLinkModal
        isOpen={isModalOpen}
        editingLink={editingLink}
        translationOptions={translationOptions}
        navbarLinks={navbar.links}
        m={m}
        onClose={handleCloseModal}
        onSave={handleSaveLink}
        setEditingLink={setEditingLink}
      />
    </>
  );
}