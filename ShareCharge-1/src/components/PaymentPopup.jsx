import { useEffect, useState } from "react";
import { motion } from "framer-motion";
// import { FaBank } from "react-icons/fa";
import PaymentForm from "./PaymentForm";


const PaymentPopup = ({ closePayment }) => {


  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-md z-50">
      <PaymentForm closePayment={closePayment} />
    </div>
  );
};

export default PaymentPopup;