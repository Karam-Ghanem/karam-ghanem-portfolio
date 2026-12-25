"use client";

import React from "react";
import {
    Badge,
    Box,
    Container,
    Flex,
    Grid,
    Heading,
    Stack,
    Text,
} from "@chakra-ui/react";

export const aboutData = {
    title: "About Me",
    subtitle:
        "Full-stack developer focused on clean architecture, responsive UI, and containerized web applications.",
    paragraphs: [
        "I'm Karam Ghanaem, a full-stack developer based in Latakia, Syria, with 3+ years of experience building modern web applications using Next.js, TypeScript, and Prisma ORM. I focus on turning requirements into maintainable interfaces, reliable data layers, and clean user experiences.",
        "I hold a Bachelor's degree in Informatics Engineering (Software Engineering & Information Systems) from Latakia University. Alongside a variety of hands-on training projects, my recent work centers on building an end-to-end containerized e-commerce platform—applying production-minded patterns to both the frontend and backend.",
        "Beyond shipping features, I care about server-side RBAC, repeatable environments with Docker Compose, and clear documentation. I'm comfortable working in both English-first codebases and Arabic workflows.",
    ],
    techGroups: [
        {
            category: "Frontend",
            items: [
                "Next.js",
                "React",
                "TypeScript",
                "Chakra UI v3",
                "Material UI",
                "Radix UI",
                "next-themes",
            ],
        },
        {
            category: "State & Data",
            items: ["React Query (TanStack Query)", "Zustand", "REST APIs"],
        },
        {
            category: "Backend & Database",
            items: ["Prisma ORM", "MySQL", "Redis (Caching)"],
        },
        {
            category: "Architecture & Reliability",
            items: [
                "Server-Side RBAC",
                "Race Condition Handling",
                "Idempotency",
                "Clean Documentation",
            ],
        },
        {
            category: "DevOps & Tools",
            items: ["Docker", "Docker Compose", "Git"],
        },
    ],
};

export function AboutSection() {
    return (
        <Box
            as="section"
            id="about"
            bg="#050C1B"
            color="#E2E8F0"
            py={{ base: 14, sm: 16, md: 20, lg: 24 }}
            px={{ base: 4, sm: 6, md: 8, lg: 10 }}
            overflowX="clip"
            w="100%"
        >
            <Container maxW="1200px" px={0}>
                {/* العنوان */}
                <Stack gap={3} textAlign="center" mb={{ base: 10, sm: 12, md: 16 }}>
                    <Heading
                        as="h2"
                        fontSize={{ base: "2xl", sm: "3xl", md: "4xl", lg: "5xl" }}
                        fontWeight="bold"
                        fontFamily="Georgia, serif"
                        color="#F8FAFC"
                        overflowWrap="anywhere"
                    >
                        About{" "}
                        <Text
                            as="span"
                            bgGradient="to-r"
                            gradientFrom="#00C8FF"
                            gradientTo="#2563EB"
                            bgClip="text"
                            color="transparent"
                        >
                            Me
                        </Text>
                    </Heading>
                    <Text
                        color="#94A3B8"
                        fontSize={{ base: "sm", sm: "md", lg: "lg" }}
                        fontFamily="Georgia, serif"
                        maxW="650px"
                        mx="auto"
                        lineHeight="1.7"
                    >
                        {aboutData.subtitle}
                    </Text>
                </Stack>

                {/* المحتوى: فقرات + مجموعات التقنيات */}
                <Grid
                    templateColumns={{ base: "1fr", lg: "1.15fr 1fr" }}
                    gap={{ base: 8, sm: 10, lg: 16 }}
                    alignItems="start"
                >
                    <Stack
                        gap={{ base: 4, sm: 5 }}
                        fontSize={{ base: "sm", sm: "md", lg: "lg" }}
                        fontFamily="Georgia, serif"
                        color="#CBD5E1"
                        lineHeight={{ base: 1.75, md: 1.85 }}
                        minW={0}
                    >
                        {aboutData.paragraphs.map((text, index) => (
                            <Text key={index} overflowWrap="anywhere">
                                {text}
                            </Text>
                        ))}
                    </Stack>

                    <Stack gap={{ base: 4, sm: 5 }} minW={0}>
                        {aboutData.techGroups.map((group) => (
                            <Box
                                key={group.category}
                                bg="#0B152B"
                                borderWidth="1px"
                                borderColor="rgba(0, 200, 255, 0.16)"
                                borderRadius="xl"
                                p={{ base: 4, sm: 5 }}
                                transition="border-color 0.2s ease"
                                _hover={{ borderColor: "rgba(0, 200, 255, 0.35)" }}
                            >
                                <Text
                                    fontSize={{ base: "11px", sm: "xs" }}
                                    fontWeight="semibold"
                                    letterSpacing="0.14em"
                                    color="#00C8FF"
                                    textTransform="uppercase"
                                    mb={3}
                                >
                                    {group.category}
                                </Text>

                                <Flex flexWrap="wrap" gap={2}>
                                    {group.items.map((item) => (
                                        <Badge
                                            key={item}
                                            px={{ base: 2.5, sm: 3 }}
                                            py={1.5}
                                            borderRadius="md"
                                            bg="rgba(37, 99, 235, 0.14)"
                                            color="#E2E8F0"
                                            borderWidth="1px"
                                            borderColor="rgba(0, 200, 255, 0.22)"
                                            fontSize={{ base: "xs", sm: "sm" }}
                                            fontWeight="medium"
                                            whiteSpace="normal"
                                        >
                                            {item}
                                        </Badge>
                                    ))}
                                </Flex>
                            </Box>
                        ))}
                    </Stack>
                </Grid>
            </Container>
        </Box>
    );
}
