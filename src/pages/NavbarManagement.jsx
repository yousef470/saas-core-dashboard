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

  // State Control
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingLink, setEditingLink] = useState(null);

  if (!navbar) return null;

  const m = t?.navbarManagement || {};

  const translationOptions = [
    { value: "", label: m.customNoTranslation || "Custom / No Translation" },
    { value: "features", label: m.features || "Features" },
    { value: "pricing", label: m.pricing || "Pricing" },
    { value: "faq", label: m.faq || "FAQ" },
    { value: "liveDemo", label: m.liveDemo || "Live Demo" },
    { value: "buyNow", label: m.buyNow || "Buy Now" },
    { value: "showcase", label: m.showcase || "Showcase" },
  ];

  // Handlers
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

    const exists = navbar.links.some((l) => l.id === editingLink.id);

    if (exists) {
      updateNavbar({
        links: navbar.links.map((l) =>
          l.id === editingLink.id ? editingLink : l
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
    const targetIndex = direction === "up" ? index - 1 : index + 1;

    if (targetIndex < 0 || targetIndex >= newLinks.length) return;

    [newLinks[index], newLinks[targetIndex]] = [
      newLinks[targetIndex],
      newLinks[index],
    ];

    updateNavbar({ links: newLinks });
  };

  return (
    <>
      <div className="max-w-6xl mx-auto space-y-8 p-4 sm:p-6">
        <NavbarHeader m={m} onReset={resetNavbar} />

        <NavbarGeneralSettings
          navbar={navbar}
          updateNavbar={updateNavbar}
          m={m}
        />

        <NavbarLinksTable
          links={navbar.links}
          m={m}
          onOpenAddModal={handleOpenAddModal}
          onOpenEditModal={handleOpenEditModal}
          onDeleteLink={deleteLink}
          onMoveLink={moveLink}
        />

        <NavbarAuthControls
          navbar={navbar}
          updateNavbar={updateNavbar}
          m={m}
        />

        <NavbarUserActions
          navbar={navbar}
          updateNavbar={updateNavbar}
          m={m}
        />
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