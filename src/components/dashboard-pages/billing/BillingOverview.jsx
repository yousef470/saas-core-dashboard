import { motion } from "framer-motion";
import BillingEcosystemCard from "./BillingEcosystemCard";
import BillingPaymentCard from "./BillingPaymentCard";

function BillingOverview({
  t,
  crmStats,
  activeStaffOnly,
  cardInfo,
  formatCardDisplay,
  handleOpenModal,
  itemVariants,
}) {
  return (
    <motion.div
      variants={itemVariants}
      className="grid gap-6 lg:grid-cols-2"
    >
      <BillingEcosystemCard
        t={t}
        crmStats={crmStats}
        activeStaffOnly={activeStaffOnly}
      />

      <BillingPaymentCard
        t={t}
        cardInfo={cardInfo}
        formatCardDisplay={formatCardDisplay}
        handleOpenModal={handleOpenModal}
      />
    </motion.div>
  );
}

export default BillingOverview;