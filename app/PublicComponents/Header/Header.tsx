"use client";

import React, { useEffect, useState } from "react";
import NextLink from "next/link";
import {
    Box,
    Flex,
    HStack,
    VStack,
    Link,
    IconButton,
    Container,
    Text,
    Portal,
} from "@chakra-ui/react";
import { Menu, X, ChevronRight } from "lucide-react";

const NAV_LINKS = [
    { label: "Services", href: "/#services" },
    { label: "About", href: "/#about" },
    { label: "Projects", href: "/#projects" },
    { label: "Contact", href: "/#contact" },
];

export default function Header() {
    const [isOpen, setIsOpen] = useState(false);

    const bg = "#0b111e";
    const borderColor = "whiteAlpha.200";
    const linkColor = "gray.100";
    const linkHoverColor = "#00d2ff";

    useEffect(() => {
        if (!isOpen) return;
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") setIsOpen(false);
        };
        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [isOpen]);

    return (
        <Box
            as="header"
            position="sticky"
            top={0}
            zIndex={1100}
            bg={bg}
            borderBottomWidth="1px"
            borderColor={borderColor}
            w="100%"
        >
            <Container
                maxW="1280px"
                px={{ base: 4, sm: 6, md: 8, lg: 10, xl: 12 }}
            >
                <Flex
                    h={{ base: "64px", sm: "68px", md: "76px" }}
                    alignItems="center"
                    justifyContent="space-between"
                >
                    {/* اللوغو KG */}
                    <Link
                        asChild
                        _hover={{ textDecoration: "none", opacity: 0.9 }}
                        flexShrink={0}
                    >
                        <NextLink href="/">
                            <Text
                                fontSize={{ base: "2xl", md: "3xl" }}
                                fontWeight="900"
                                letterSpacing="-2px"
                                bgGradient="to-r"
                                gradientFrom="#00d2ff"
                                gradientTo="#2b7fff"
                                bgClip="text"
                                color="transparent"
                                userSelect="none"
                            >
                                KG
                            </Text>
                        </NextLink>
                    </Link>

                    {/* روابط سطح المكتب والتابلت (768px+) */}
                    <HStack
                        gap={{ md: 5, lg: 8, xl: 10 }}
                        display={{ base: "none", md: "flex" }}
                        alignItems="center"
                    >
                        {NAV_LINKS.map((item) => (
                            <Link
                                key={item.href}
                                asChild
                                fontSize={{ md: "sm", lg: "md" }}
                                fontFamily="Georgia, serif"
                                color={linkColor}
                                fontWeight="500"
                                transition="color 0.2s ease"
                                _hover={{ textDecoration: "none", color: linkHoverColor }}
                            >
                                <NextLink href={item.href}>{item.label}</NextLink>
                            </Link>
                        ))}
                    </HStack>

                    {/* زر الموبايل (320px / 480px) */}
                    <HStack gap={2} display={{ base: "flex", md: "none" }}>
                        <IconButton
                            aria-label={isOpen ? "Close menu" : "Open menu"}
                            onClick={() => setIsOpen((prev) => !prev)}
                            variant="outline"
                            size="sm"
                            borderColor={isOpen ? "#00d2ff" : "whiteAlpha.200"}
                            color={isOpen ? "#00d2ff" : linkColor}
                            borderRadius="lg"
                            _hover={{ borderColor: "#00d2ff", color: "#00d2ff" }}
                        >
                            {isOpen ? <X size={18} /> : <Menu size={18} />}
                        </IconButton>
                    </HStack>
                </Flex>
            </Container>

            {/* قائمة منسدلة بعرض الشاشة وتبدأ تحت الهيدر مباشرة */}
            {isOpen && (
                <Portal>
                    <Box
                        position="fixed"
                        top={{ base: "64px", sm: "68px" }}
                        left={0}
                        right={0}
                        bottom={0}
                        zIndex={1050}
                        bg="blackAlpha.600"
                        backdropFilter="blur(3px)"
                        onClick={() => setIsOpen(false)}
                    >
                        <Box
                            w="100%"
                            bg="#0d1526"
                            borderBottomWidth="1px"
                            borderColor="whiteAlpha.200"
                            boxShadow="xl"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <Container maxW="1280px" px={{ base: 4, sm: 6 }} py={3}>
                                <VStack gap={1} align="stretch">
                                    {NAV_LINKS.map((item) => (
                                        <Link
                                            key={item.href}
                                            asChild
                                            onClick={() => setIsOpen(false)}
                                            _hover={{ textDecoration: "none" }}
                                        >
                                            <NextLink href={item.href}>
                                                <Flex
                                                    align="center"
                                                    justify="space-between"
                                                    px={3}
                                                    py={2.5}
                                                    borderRadius="lg"
                                                    color={linkColor}
                                                    fontSize="sm"
                                                    fontWeight="500"
                                                    transition="all 0.15s ease"
                                                    _hover={{
                                                        bg: "whiteAlpha.100",
                                                        color: "#00d2ff",
                                                    }}
                                                >
                                                    <Text>{item.label}</Text>
                                                    <ChevronRight size={15} opacity={0.65} />
                                                </Flex>
                                            </NextLink>
                                        </Link>
                                    ))}
                                </VStack>
                            </Container>
                        </Box>
                    </Box>
                </Portal>
            )}
        </Box>
    );
}
