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
        description: "Responsive interfaces with Next.js App Router, React and TypeScript.",
        items: ["Chakra UI, Tailwind CSS & Material UI", "TanStack React Query & Zustand", "React Hook Form"],
    },
    {
        number: "02",
        title: "Backend & Database",
        description: "APIs and relational data models built with Prisma ORM and MySQL.",
        items: ["Next.js API Routes & REST APIs", "Zod input validation", "NextAuth with role-based access"],
    },
    {
        number: "03",
        title: "Performance & Reliability",
        description: "Keeping data correct and responses fast under concurrent requests.",
        items: ["Atomic transactions & idempotency", "Redis caching & rate limiting", "k6 load-testing scripts"],
    },
    {
        number: "04",
        title: "DevOps & AI Integration",
        description: "Containerized apps, deployment and AI features.",
        items: ["Docker & Docker Compose", "Vercel deployment", "Google Gemini API"],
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
