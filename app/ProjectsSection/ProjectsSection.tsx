"use client";

import React from "react";
import NextImage from "next/image";
import {
    Badge,
    Box,
    Button,
    Container,
    Flex,
    Heading,
    HStack,
    Icon,
    SimpleGrid,
    Stack,
    Text,
} from "@chakra-ui/react";
import { ExternalLink, Sparkles } from "lucide-react";
import { FaGithub } from "react-icons/fa";

export const projectsData = [
    {
        id: "nike-store",
        title: "Nike Store - Full-Stack E-Commerce Platform",
        description:
            "A full-stack e-commerce platform built with Next.js and TypeScript featuring product management, shopping cart, favorites, reviews, and an admin dashboard. It integrates a Gemini AI assistant, authentication with NextAuth, image uploads, Redis rate limiting, and Docker support.",
        image: "/nike-store-project-img.jpeg",
        tags: [
            "Next.js",
            "TypeScript",
            "Prisma",
            "MySQL",
            "NextAuth",
            "Chakra UI",
        ],
        codeUrl: "https://github.com/Karam-Ghanem/nike-store-fullstack",
        liveUrl: "https://nike-store-fullstack.vercel.app/",
        isPlaceholder: false,
    },

];

export function ProjectsSection() {
    return (
        <Box
            as="section"
            id="projects"
            bg="#050C1B"
            color="#E2E8F0"
            py={{ base: 14, sm: 16, md: 20, lg: 24 }}
            px={{ base: 4, sm: 6, md: 8, lg: 10 }}
            overflowX="clip"
            w="100%"
        >
            <Container maxW="1280px" px={0}>
                {/* ترويسة القسم */}
                <Stack
                    gap={3}
                    textAlign="center"
                    maxW="740px"
                    mx="auto"
                    mb={{ base: 10, sm: 12, md: 14 }}
                >
                    <Heading
                        as="h2"
                        fontSize={{ base: "2xl", sm: "3xl", md: "4xl", lg: "5xl" }}
                        fontWeight="bold"
                        fontFamily="Georgia, serif"
                        color="#F8FAFC"
                        overflowWrap="anywhere"
                    >
                        Featured{" "}
                        <Text
                            as="span"
                            bgGradient="to-r"
                            gradientFrom="#00C8FF"
                            gradientTo="#2563EB"
                            bgClip="text"
                            color="transparent"
                        >
                            Projects
                        </Text>
                    </Heading>

                    <Text
                        fontSize={{ base: "sm", sm: "md", lg: "lg" }}
                        color="#94A3B8"
                        fontFamily="Georgia, serif"
                        lineHeight="1.7"
                    >
                        A curated selection of full-stack builds and planned concepts
                        spanning e-commerce, workflows, and reporting dashboards.
                    </Text>
                </Stack>

                {/* شبكة المشاريع: 1 عمود (320/480) -> 2 أعمدة (768) -> 3 أعمدة (1024+) */}
                <SimpleGrid
                    columns={{ base: 1, md: 2, lg: 3 }}
                    gap={{ base: 5, sm: 6, lg: 7 }}
                    alignItems="stretch"
                >
                    {projectsData.map((project) => {
                        const hasCode = !project.isPlaceholder && project.codeUrl !== "#";
                        const hasLive = !project.isPlaceholder && project.liveUrl !== "#";

                        return (
                            <Flex
                                key={project.id}
                                direction="column"
                                bg="#0B152B"
                                borderWidth="1px"
                                borderColor={
                                    project.isPlaceholder
                                        ? "rgba(148, 163, 184, 0.16)"
                                        : "rgba(0, 200, 255, 0.35)"
                                }
                                borderRadius="2xl"
                                overflow="hidden"
                                minW={0}
                                transition="all 0.22s ease"
                                _hover={{
                                    borderColor: "rgba(0, 200, 255, 0.65)",
                                    transform: "translateY(-4px)",
                                }}
                            >
                                {/* صورة المشروع */}
                                <Box
                                    position="relative"
                                    w="100%"
                                    h={{ base: "190px", sm: "215px", md: "225px" }}
                                    bg="#081122"
                                    overflow="hidden"
                                    flexShrink={0}
                                >
                                    <NextImage
                                        src={project.image}
                                        alt={project.title}
                                        fill
                                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                        style={{ objectFit: "cover" }}
                                    />

                                    <HStack
                                        position="absolute"
                                        top={3}
                                        left={3}
                                        zIndex={2}
                                        gap={2}
                                    >
                                        {!project.isPlaceholder ? (
                                            <Badge
                                                px={2.5}
                                                py={1}
                                                borderRadius="md"
                                                bg="rgba(5, 12, 27, 0.85)"
                                                color="#00C8FF"
                                                borderWidth="1px"
                                                borderColor="rgba(0, 200, 255, 0.45)"
                                                fontSize="11px"
                                                fontWeight="semibold"
                                            >
                                                <HStack gap={1}>
                                                    <Icon as={Sparkles} boxSize={3} />
                                                    <Text>Featured</Text>
                                                </HStack>
                                            </Badge>
                                        ) : (
                                            <Badge
                                                px={2.5}
                                                py={1}
                                                borderRadius="md"
                                                bg="rgba(5, 12, 27, 0.85)"
                                                color="#CBD5E1"
                                                borderWidth="1px"
                                                borderColor="rgba(148, 163, 184, 0.35)"
                                                fontSize="11px"
                                                fontWeight="medium"
                                            >
                                                Planned Concept
                                            </Badge>
                                        )}
                                    </HStack>
                                </Box>

                                {/* محتوى البطاقة */}
                                <Flex
                                    direction="column"
                                    justify="space-between"
                                    flex={1}
                                    p={{ base: 4, sm: 5, md: 6 }}
                                    gap={5}
                                >
                                    <Stack gap={2.5} minW={0}>
                                        <Heading
                                            as="h3"
                                            fontSize={{ base: "md", sm: "lg" }}
                                            fontWeight="bold"
                                            fontFamily="Georgia, serif"
                                            color="#F8FAFC"
                                            lineHeight="1.35"
                                            overflowWrap="anywhere"
                                        >
                                            {project.title}
                                        </Heading>

                                        <Text
                                            fontSize={{ base: "xs", sm: "sm" }}
                                            color="#94A3B8"
                                            lineHeight="1.65"
                                            overflowWrap="anywhere"
                                        >
                                            {project.description}
                                        </Text>

                                        {/* الوسوم */}
                                        <Flex flexWrap="wrap" gap={1.5} pt={1.5}>
                                            {project.tags.map((tag) => (
                                                <Badge
                                                    key={tag}
                                                    px={2.5}
                                                    py={1}
                                                    borderRadius="md"
                                                    bg="rgba(37, 99, 235, 0.14)"
                                                    color="#CBD5E1"
                                                    borderWidth="1px"
                                                    borderColor="rgba(0, 200, 255, 0.2)"
                                                    fontSize="11px"
                                                    fontWeight="medium"
                                                >
                                                    {tag}
                                                </Badge>
                                            ))}
                                        </Flex>
                                    </Stack>

                                    {/* أزرار Code و Live Demo */}
                                    <Flex
                                        gap={3}
                                        direction={{ base: "column", sm: "row" }}
                                        pt={1}
                                    >
                                        {hasCode ? (
                                            <Button
                                                asChild
                                                flex={1}
                                                variant="outline"
                                                size="sm"
                                                borderColor="whiteAlpha.300"
                                                color="#E2E8F0"
                                                _hover={{
                                                    bg: "whiteAlpha.100",
                                                    borderColor: "#00C8FF",
                                                }}
                                            >
                                                <a
                                                    href={project.codeUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                >
                                                    <Icon as={FaGithub} boxSize={4} />
                                                    Code
                                                </a>
                                            </Button>
                                        ) : (
                                            <Button
                                                flex={1}
                                                variant="outline"
                                                size="sm"
                                                disabled
                                                borderColor="whiteAlpha.200"
                                                color="gray.500"
                                            >
                                                <Icon as={FaGithub} boxSize={4} />
                                                Code Soon
                                            </Button>
                                        )}

                                        {hasLive ? (
                                            <Button
                                                asChild
                                                flex={1}
                                                size="sm"
                                                bgGradient="to-r"
                                                gradientFrom="#00C8FF"
                                                gradientTo="#2563EB"
                                                color="#050C1B"
                                                fontWeight="semibold"
                                                _hover={{ opacity: 0.92 }}
                                            >
                                                <a
                                                    href={project.liveUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                >
                                                    <Icon as={ExternalLink} boxSize={4} />
                                                    Live Demo
                                                </a>
                                            </Button>
                                        ) : (
                                            <Button
                                                flex={1}
                                                size="sm"
                                                disabled
                                                bg="whiteAlpha.100"
                                                color="gray.500"
                                            >
                                                <Icon as={ExternalLink} boxSize={4} />
                                                Demo Soon
                                            </Button>
                                        )}
                                    </Flex>
                                </Flex>
                            </Flex>
                        );
                    })}
                </SimpleGrid>
            </Container>
        </Box>
    );
}
