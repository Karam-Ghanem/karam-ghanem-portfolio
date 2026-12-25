"use client";

import React, { useState } from "react";
import {
    Box,
    Button,
    Container,
    Flex,
    Grid,
    Heading,
    Input,
    Stack,
    Text,
    Textarea,
} from "@chakra-ui/react";
import { Mail, Phone, MapPin, Send } from "lucide-react";

export const contactData = {
    title: "Get In",
    highlight: "Touch",
    subtitle:
        "Need a full-stack Next.js & TypeScript engineer for your next product or launch? Share your goals and I'll reply within 24 hours with the best way to collaborate.",
    info: [
        {
            label: "Email",
            value: "karamghanem34@gmail.com",
            href: "mailto:karamghanem34@gmail.com",
        },
        {
            label: "Phone",
            value: "+963 938309217",
            href: "tel:+963938309217",
        },
        {
            label: "Location",
            value: "Jableh, Latakia, Syria",
            href: null,
        },
    ],
    form: {
        nameLabel: "Name",
        namePlaceholder: "Your name",
        emailLabel: "Email",
        emailPlaceholder: "your.email@example.com",
        messageLabel: "Message",
        messagePlaceholder: "Tell me about your project, timeline, or role...",
        submitText: "Send Message",
    },
};

const INFO_ICONS = [Mail, Phone, MapPin];

export function ContactSection() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [company, setCompany] = useState(""); // honeypot ضد السبام
    const [status, setStatus] = useState<
        "idle" | "submitting" | "success" | "error"
    >("idle");
    const [feedback, setFeedback] = useState("");

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setStatus("submitting");
        setFeedback("");

        try {
            const res = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name, email, message, company }),
            });

            const data = (await res.json()) as { error?: string };

            if (!res.ok) {
                setStatus("error");
                setFeedback(data.error ?? "Could not send message. Please try again.");
                return;
            }

            setStatus("success");
            setFeedback("Message sent! I will reply within 24 hours.");
            setName("");
            setEmail("");
            setMessage("");
            setCompany("");
        } catch {
            setStatus("error");
            setFeedback("Network error. Please try again later.");
        }
    }

    return (
        <Box
            as="section"
            id="contact"
            bg="#050C1B"
            color="#E2E8F0"
            py={{ base: 14, sm: 16, md: 20, lg: 24 }}
            px={{ base: 4, sm: 6, md: 8, lg: 10 }}
            overflowX="clip"
            w="100%"
        >
            <Container maxW="1200px" px={0}>
                {/* ترويسة القسم */}
                <Stack
                    gap={3}
                    textAlign="center"
                    maxW="700px"
                    mx="auto"
                    mb={{ base: 10, sm: 12, md: 16 }}
                >
                    <Heading
                        as="h2"
                        fontSize={{ base: "2xl", sm: "3xl", md: "4xl", lg: "5xl" }}
                        fontWeight="bold"
                        fontFamily="Georgia, serif"
                        color="#F8FAFC"
                        overflowWrap="anywhere"
                    >
                        {contactData.title}{" "}
                        <Text
                            as="span"
                            bgGradient="to-r"
                            gradientFrom="#00C8FF"
                            gradientTo="#2563EB"
                            bgClip="text"
                            color="transparent"
                        >
                            {contactData.highlight}
                        </Text>
                    </Heading>

                    <Text
                        fontSize={{ base: "sm", sm: "md" }}
                        color="#94A3B8"
                        fontFamily="Georgia, serif"
                        lineHeight="1.75"
                    >
                        {contactData.subtitle}
                    </Text>
                </Stack>

                {/* المحتوى: بطاقات المعلومات + النموذج */}
                <Grid
                    templateColumns={{ base: "1fr", lg: "360px 1fr" }}
                    gap={{ base: 6, sm: 7, lg: 8 }}
                    alignItems="stretch"
                >
                    {/* عمود المعلومات */}
                    <Stack gap={{ base: 4, sm: 5 }} minW={0}>
                        {contactData.info.map((item, idx) => {
                            const InfoIcon = INFO_ICONS[idx] ?? Mail;

                            const cardContent = (
                                <Flex
                                    align="center"
                                    gap={4}
                                    bg="#0B152B"
                                    borderWidth="1px"
                                    borderColor="rgba(0, 200, 255, 0.16)"
                                    borderRadius="2xl"
                                    p={{ base: 4, sm: 5 }}
                                    transition="all 0.2s ease"
                                    _hover={
                                        item.href
                                            ? {
                                                borderColor: "rgba(0, 200, 255, 0.55)",
                                                bg: "#0D1A34",
                                            }
                                            : undefined
                                    }
                                >
                                    <Flex
                                        align="center"
                                        justify="center"
                                        w={{ base: "42px", sm: "46px" }}
                                        h={{ base: "42px", sm: "46px" }}
                                        borderRadius="xl"
                                        bg="rgba(0, 200, 255, 0.12)"
                                        color="#00C8FF"
                                        flexShrink={0}
                                    >
                                        <InfoIcon size={20} />
                                    </Flex>

                                    <Box minW={0}>
                                        <Text
                                            fontSize="sm"
                                            fontWeight="semibold"
                                            fontFamily="Georgia, serif"
                                            color="#F8FAFC"
                                        >
                                            {item.label}
                                        </Text>
                                        <Text
                                            fontSize={{ base: "xs", sm: "sm" }}
                                            color="#94A3B8"
                                            overflowWrap="anywhere"
                                        >
                                            {item.value}
                                        </Text>
                                    </Box>
                                </Flex>
                            );

                            if (item.href) {
                                return (
                                    <Box
                                        key={item.label}
                                        asChild
                                        _hover={{ textDecoration: "none" }}
                                    >
                                        <a href={item.href}>{cardContent}</a>
                                    </Box>
                                );
                            }

                            return <Box key={item.label}>{cardContent}</Box>;
                        })}
                    </Stack>

                    {/* نموذج التواصل */}
                    <Box
                        bg="#0B152B"
                        borderWidth="1px"
                        borderColor="rgba(0, 200, 255, 0.16)"
                        borderRadius="2xl"
                        p={{ base: 5, sm: 6, md: 8 }}
                        minW={0}
                    >
                        <form onSubmit={handleSubmit}>
                            <Stack gap={{ base: 4, sm: 5 }}>
                                {/* حقل مخفي للبوتات */}
                                <input
                                    type="text"
                                    name="company"
                                    tabIndex={-1}
                                    autoComplete="off"
                                    value={company}
                                    onChange={(e) => setCompany(e.target.value)}
                                    style={{ display: "none" }}
                                />

                                <Box>
                                    <label
                                        htmlFor="contact-name"
                                        style={{
                                            display: "block",
                                            fontSize: "0.875rem",
                                            fontWeight: 500,
                                            fontFamily: "Georgia, serif",
                                            color: "#E2E8F0",
                                            marginBottom: "0.5rem",
                                        }}
                                    >
                                        {contactData.form.nameLabel}
                                    </label>
                                    <Input
                                        id="contact-name"
                                        name="name"
                                        type="text"
                                        required
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        placeholder={contactData.form.namePlaceholder}
                                        bg="#081122"
                                        borderColor="rgba(148, 163, 184, 0.22)"
                                        color="#F8FAFC"
                                        _placeholder={{ color: "#64748B" }}
                                        _focus={{
                                            borderColor: "#00C8FF",
                                            boxShadow: "0 0 0 1px #00C8FF",
                                        }}
                                    />
                                </Box>

                                <Box>
                                    <label
                                        htmlFor="contact-email"
                                        style={{
                                            display: "block",
                                            fontSize: "0.875rem",
                                            fontWeight: 500,
                                            fontFamily: "Georgia, serif",
                                            color: "#E2E8F0",
                                            marginBottom: "0.5rem",
                                        }}
                                    >
                                        {contactData.form.emailLabel}
                                    </label>
                                    <Input
                                        id="contact-email"
                                        name="email"
                                        type="email"
                                        required
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder={contactData.form.emailPlaceholder}
                                        bg="#081122"
                                        borderColor="rgba(148, 163, 184, 0.22)"
                                        color="#F8FAFC"
                                        _placeholder={{ color: "#64748B" }}
                                        _focus={{
                                            borderColor: "#00C8FF",
                                            boxShadow: "0 0 0 1px #00C8FF",
                                        }}
                                    />
                                </Box>

                                <Box>
                                    <label
                                        htmlFor="contact-message"
                                        style={{
                                            display: "block",
                                            fontSize: "0.875rem",
                                            fontWeight: 500,
                                            fontFamily: "Georgia, serif",
                                            color: "#E2E8F0",
                                            marginBottom: "0.5rem",
                                        }}
                                    >
                                        {contactData.form.messageLabel}
                                    </label>
                                    <Textarea
                                        id="contact-message"
                                        name="message"
                                        rows={5}
                                        required
                                        value={message}
                                        onChange={(e) => setMessage(e.target.value)}
                                        placeholder={contactData.form.messagePlaceholder}
                                        bg="#081122"
                                        borderColor="rgba(148, 163, 184, 0.22)"
                                        color="#F8FAFC"
                                        resize="vertical"
                                        _placeholder={{ color: "#64748B" }}
                                        _focus={{
                                            borderColor: "#00C8FF",
                                            boxShadow: "0 0 0 1px #00C8FF",
                                        }}
                                    />
                                </Box>

                                {feedback && (
                                    <Text
                                        fontSize="sm"
                                        color={status === "success" ? "#34D399" : "#F87171"}
                                    >
                                        {feedback}
                                    </Text>
                                )}

                                <Button
                                    type="submit"
                                    size="lg"
                                    w="100%"
                                    loading={status === "submitting"}
                                    disabled={status === "submitting"}
                                    bgGradient="to-r"
                                    gradientFrom="#00C8FF"
                                    gradientTo="#2563EB"
                                    color="#050C1B"
                                    fontWeight="semibold"
                                    _hover={{ opacity: 0.94 }}
                                >
                                    <Send size={16} />
                                    {contactData.form.submitText}
                                </Button>
                            </Stack>
                        </form>
                    </Box>
                </Grid>
            </Container>
        </Box>
    );
}
