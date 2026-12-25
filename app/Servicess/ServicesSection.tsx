"use client";

import React from "react";
import {
    Box,
    Container,
    Flex,
    Heading,
    HStack,
    Icon,
    SimpleGrid,
    Text,
    VStack,
} from "@chakra-ui/react";
import { Code2, Layers, ShoppingBag, Container as DockerIcon } from "lucide-react";

export const servicesData = [
    {
        number: "01",
        title: "Frontend Development",
        description:
            "Crafting responsive interfaces with Next.js, TypeScript, and Chakra UI v3 with light/dark color mode support.",
        items: [
            "Mobile menus, favorites & interactive UI states",
            "next-themes color mode & responsive layouts",
            "Clean component structure & metadata setup",
        ],
    },
    {
        number: "02",
        title: "Full-Stack Architecture",
        description:
            "Building end-to-end Next.js applications with structured server logic, caching, and relational schemas.",
        items: [
            "React Query data fetching & synchronization",
            "Prisma ORM modeling & relational queries",
            "Server-side RBAC & protected workflows",
        ],
    },
    {
        number: "03",
        title: "E-Commerce Systems",
        description:
            "Engineering commerce flows demonstrated in the Nike Store build, from catalog discovery to assisted shopping.",
        items: [
            "Product catalogs, favorites & cart interactions",
            "AI shopping assistant integration",
            "Order & state consistency across sessions",
        ],
    },
    {
        number: "04",
        title: "Containerization & Docs",
        description:
            "Packaging applications for repeatable local and production runs with clear portfolio documentation.",
        items: [
            "Docker Compose for app & database services",
            "Build verification & environment checks",
            "Portfolio-ready README & architecture notes",
        ],
    },
];

const SERVICE_ICONS = [Code2, Layers, ShoppingBag, DockerIcon];

export function ServicesSection() {
    return (
        <Box
            as="section"
            id="services"
            bg="#050C1B"
            color="#E2E8F0"
            py={{ base: 14, sm: 16, md: 20, lg: 24 }}
            px={{ base: 4, sm: 6, md: 8, lg: 10 }}
            overflowX="clip"
            w="100%"
        >
            <Container maxW="1280px" px={0}>
                {/* ترويسة القسم */}
                <VStack
                    gap={{ base: 2.5, sm: 3 }}
                    textAlign="center"
                    maxW="760px"
                    mx="auto"
                    mb={{ base: 10, sm: 12, md: 14 }}
                >
                    <Text
                        fontSize={{ base: "11px", sm: "xs" }}
                        letterSpacing="0.22em"
                        textTransform="uppercase"
                        color="#00C8FF"
                        fontWeight="semibold"
                    >
                        SERVICES
                    </Text>

                    <Heading
                        as="h2"
                        fontSize={{ base: "2xl", sm: "3xl", md: "4xl", lg: "5xl" }}
                        fontWeight="bold"
                        fontFamily="Georgia, serif"
                        lineHeight={{ base: 1.2, md: 1.15 }}
                        color="#F8FAFC"
                        overflowWrap="anywhere"
                    >
                        How I{" "}
                        <Text
                            as="span"
                            bgGradient="to-r"
                            gradientFrom="#00D2FF"
                            gradientTo="#8B5CF6"
                            bgClip="text"
                            color="transparent"
                        >
                            Deliver
                        </Text>{" "}
                        Value
                    </Heading>

                    <Text
                        fontSize={{ base: "sm", sm: "md" }}
                        color="#94A3B8"
                        lineHeight={{ base: 1.65, md: 1.75 }}
                        fontFamily="Georgia, serif"
                        px={{ base: 1, sm: 0 }}
                    >
                        From responsive Next.js interfaces to Prisma schemas, Dockerized
                        workflows, and assisted commerce—built for clarity and scale.
                    </Text>
                </VStack>

                {/* شبكة البطاقات: 320/480 -> 1 عمود، 768 -> 2 أعمدة، 1280+ -> 4 أعمدة */}
                <SimpleGrid
                    columns={{ base: 1, md: 2, xl: 4 }}
                    gap={{ base: 4, sm: 5, lg: 6 }}
                    alignItems="stretch"
                >
                    {servicesData.map((service, index) => {
                        const ServiceIcon = SERVICE_ICONS[index] ?? Code2;
                        const isHighlighted = service.number === "02";

                        return (
                            <Flex
                                key={service.number}
                                direction="column"
                                justify="space-between"
                                p={{ base: 5, sm: 6 }}
                                borderRadius="2xl"
                                bg={isHighlighted ? "#0B162C" : "#081122"}
                                borderWidth="1px"
                                borderColor={
                                    isHighlighted
                                        ? "rgba(0, 200, 255, 0.55)"
                                        : "rgba(148, 163, 184, 0.16)"
                                }
                                boxShadow={
                                    isHighlighted
                                        ? "0 0 0 1px rgba(0, 200, 255, 0.15), 0 18px 40px rgba(0, 0, 0, 0.35)"
                                        : "none"
                                }
                                transition="all 0.2s ease"
                                minW={0}
                                _hover={{
                                    borderColor: "rgba(0, 200, 255, 0.55)",
                                    bg: "#0B162C",
                                    transform: "translateY(-3px)",
                                }}
                            >
                                <Box>
                                    {/* الصف العلوي: الأيقونة والرقم */}
                                    <Flex
                                        align="center"
                                        justify="space-between"
                                        mb={{ base: 5, sm: 6 }}
                                    >
                                        <Flex
                                            align="center"
                                            justify="center"
                                            w={{ base: "38px", sm: "42px" }}
                                            h={{ base: "38px", sm: "42px" }}
                                            borderRadius="xl"
                                            bg={
                                                isHighlighted
                                                    ? "rgba(0, 200, 255, 0.16)"
                                                    : "rgba(0, 200, 255, 0.08)"
                                            }
                                            color="#00C8FF"
                                            flexShrink={0}
                                        >
                                            <Icon as={ServiceIcon} boxSize={{ base: 4.5, sm: 5 }} />
                                        </Flex>

                                        <Text
                                            fontSize={{ base: "lg", sm: "xl" }}
                                            fontWeight="semibold"
                                            fontFamily="Georgia, serif"
                                            color={isHighlighted ? "#E2E8F0" : "#64748B"}
                                            letterSpacing="0.04em"
                                        >
                                            {service.number}
                                        </Text>
                                    </Flex>

                                    {/* العنوان والوصف */}
                                    <Heading
                                        as="h3"
                                        fontSize={{ base: "lg", sm: "xl" }}
                                        fontWeight="bold"
                                        fontFamily="Georgia, serif"
                                        color="#F8FAFC"
                                        mb={2.5}
                                        overflowWrap="anywhere"
                                    >
                                        {service.title}
                                    </Heading>

                                    <Text
                                        fontSize={{ base: "xs", sm: "sm" }}
                                        color="#94A3B8"
                                        lineHeight="1.7"
                                        mb={5}
                                    >
                                        {service.description}
                                    </Text>
                                </Box>

                                {/* النقاط */}
                                <VStack gap={2.5} align="stretch">
                                    {service.items.map((point) => (
                                        <HStack key={point} align="flex-start" gap={2.5}>
                                            <Box
                                                w="6px"
                                                h="6px"
                                                borderRadius="full"
                                                bg="#00C8FF"
                                                mt="7px"
                                                flexShrink={0}
                                            />
                                            <Text
                                                fontSize={{ base: "xs", sm: "sm" }}
                                                color="#CBD5E1"
                                                lineHeight="1.55"
                                                overflowWrap="anywhere"
                                            >
                                                {point}
                                            </Text>
                                        </HStack>
                                    ))}
                                </VStack>
                            </Flex>
                        );
                    })}
                </SimpleGrid>
            </Container>
        </Box>
    );
}
