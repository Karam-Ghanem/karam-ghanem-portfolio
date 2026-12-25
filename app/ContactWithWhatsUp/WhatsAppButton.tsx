import React from "react";
import { Box } from "@chakra-ui/react";
import { FaWhatsapp } from "react-icons/fa";

const WHATSAPP_PHONE = "963938309217";
const WHATSAPP_MESSAGE =
    "مرحباً كرم، أود التواصل معك بخصوص مشروع أو فرصة عمل.";

const whatsappHref = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(
    WHATSAPP_MESSAGE
)}`;

export function WhatsAppButton() {
    return (
        <Box
            asChild
            position="fixed"
            right={{ base: 4, sm: 6, md: 7 }}
            bottom={{ base: 4, sm: 6, md: 7 }}
            zIndex={50}
            w={{ base: "52px", sm: "58px" }}
            h={{ base: "52px", sm: "58px" }}
            borderRadius="full"
            bgGradient="to-r"
            gradientFrom="#00C8FF"
            gradientTo="#2563EB"
            color="#050C1B"
            display="flex"
            alignItems="center"
            justifyContent="center"
            boxShadow="0 10px 28px rgba(0, 200, 255, 0.32)"
            borderWidth="2px"
            borderColor="rgba(255, 255, 255, 0.25)"
            transition="all 0.2s ease"
            _hover={{
                transform: "translateY(-3px) scale(1.04)",
                boxShadow: "0 14px 34px rgba(0, 200, 255, 0.48)",
            }}
            _active={{
                transform: "scale(0.96)",
            }}
        >
            <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with Karam Ghanem on WhatsApp"
                title="تواصل معي عبر واتساب"
            >
                <FaWhatsapp size={28} />
            </a>
        </Box>
    );
}
