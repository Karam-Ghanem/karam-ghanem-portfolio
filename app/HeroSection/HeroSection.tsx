"use client"

import NextImage from "next/image"
import {
    Badge,
    Box,
    Button,
    Flex,
    Heading,
    HStack,
    Icon,
    Stack,
    Text,
} from "@chakra-ui/react"
import { FiCheckCircle, FiDownload, FiMail } from "react-icons/fi"

export function HeroSection() {
    return (
        <Box
            as="section"
            bg="#050C1B"
            color="#E2E8F0"
            py={{ base: 8, sm: 12, md: 20, lg: 24 }}
            px={{ base: 4, sm: 6, md: 8, lg: 10 }}
            overflowX="clip"
            w="100%"
        >
            <Flex
                maxW="1200px"
                mx="auto"
                align="center"
                justify="space-between"
                gap={{ base: 10, md: 12, lg: 10 }}
                direction={{ base: "column", lg: "row" }}
            >
                <Stack gap={{ base: 4, sm: 5 }} maxW="640px" w="100%" minW={0}>
                    <Badge
                        alignSelf="flex-start"
                        maxW="100%"
                        whiteSpace="normal"
                        textAlign="left"
                        px={{ base: 3, sm: 3.5 }}
                        py={1.5}
                        borderRadius="full"
                        bg="rgba(0, 200, 255, 0.1)"
                        color="#00C8FF"
                        border="1px solid rgba(0, 200, 255, 0.25)"
                        fontSize={{ base: "11px", sm: "xs" }}
                        fontWeight="medium"
                    >
                        Available for freelance, remote roles &amp; full-stack builds
                    </Badge>

                    <Text
                        fontSize={{ base: "11px", sm: "xs" }}
                        letterSpacing={{ base: "0.1em", sm: "0.16em" }}
                        color="#00C8FF"
                        fontWeight="semibold"
                        overflowWrap="anywhere"
                    >
                        FULL-STACK DEVELOPER · NEXT.JS, TYPESCRIPT, PRISMA ORM
                    </Text>

                    <Heading
                        as="h1"
                        fontSize={{ base: "3xl", sm: "4xl", md: "5xl", lg: "6xl" }}
                        lineHeight={{ base: 1.12, md: 1.05 }}
                        fontWeight="bold"
                        color="#F8FAFC"
                        overflowWrap="anywhere"
                    >
                        Karam Ghanaem
                    </Heading>

                    <Text
                        fontSize={{ base: "sm", sm: "md", lg: "lg" }}
                        color="#94A3B8"
                        lineHeight={{ base: 1.65, md: 1.75 }}
                    >
                        Building production-ready commerce platforms with clean architecture and
                        real-world workflows. Highlighted by the containerized Nike Store
                        full-stack build featuring React Query, Prisma ORM, and an AI shopping
                        assistant.
                    </Text>

                    <Flex
                        gap={3}
                        direction={{ base: "column", sm: "row" }}
                        flexWrap="wrap"
                        pt={1}
                        w="100%"
                    >
                        <Button
                            asChild
                            bgGradient="to-r"
                            gradientFrom="#00C8FF"
                            gradientTo="#2563EB"
                            color="#050C1B"
                            fontWeight="semibold"
                            px={6}
                            w={{ base: "100%", sm: "auto" }}
                        >
                            <a href="#projects">View Nike Store</a>
                        </Button>

                        <Button
                            asChild
                            variant="outline"
                            borderColor="whiteAlpha.300"
                            color="#E2E8F0"
                            _hover={{ bg: "whiteAlpha.100" }}
                            w={{ base: "100%", sm: "auto" }}
                        >
                            <a href="/Karam_Ghanem_FullStack_CV.pdf" download>
                                <Icon as={FiDownload} />
                                Download CV
                            </a>
                        </Button>

                        <Button
                            asChild
                            variant="outline"
                            borderColor="whiteAlpha.300"
                            color="#E2E8F0"
                            _hover={{ bg: "whiteAlpha.100" }}
                            w={{ base: "100%", sm: "auto" }}
                        >
                            <a href="#contact">
                                <Icon as={FiMail} />
                                Contact
                            </a>
                        </Button>
                    </Flex>

                    <HStack
                        gap={{ base: 3, sm: 5 }}
                        flexWrap="wrap"
                        pt={{ base: 2, sm: 3 }}
                        color="#CBD5E1"
                        fontSize={{ base: "xs", sm: "sm" }}
                    >
                        <HStack gap={1.5}>
                            <Icon as={FiCheckCircle} color="#00C8FF" />
                            <Text>Next.js &amp; TypeScript</Text>
                        </HStack>
                        <HStack gap={1.5}>
                            <Icon as={FiCheckCircle} color="#00C8FF" />
                            <Text>Server-Side RBAC</Text>
                        </HStack>
                        <HStack gap={1.5}>
                            <Icon as={FiCheckCircle} color="#00C8FF" />
                            <Text>Docker Ready</Text>
                        </HStack>
                    </HStack>
                </Stack>

                <Box
                    position="relative"
                    w={{ base: "100%", sm: "340px", md: "360px" }}
                    maxW="360px"
                    flexShrink={0}
                    mt={{ base: 2, lg: 0 }}
                >
                    <Box
                        position="absolute"
                        top={{ base: "-12px", sm: "-18px" }}
                        left={{ base: "8px", sm: "-14px" }}
                        zIndex={2}
                        bg="#0B152B"
                        border="1px solid rgba(0, 200, 255, 0.25)"
                        borderRadius="xl"
                        px={{ base: 3, sm: 4 }}
                        py={{ base: 2, sm: 2.5 }}
                    >
                        <Text
                            fontSize={{ base: "lg", sm: "xl" }}
                            fontWeight="bold"
                            color="#00C8FF"
                            lineHeight="1.1"
                        >
                            3+
                        </Text>
                        <Text fontSize="xs" color="#94A3B8">
                            Years Experience
                        </Text>
                    </Box>

                    <Box
                        position="relative"
                        overflow="hidden"
                        borderRadius="2xl"
                        border="1px solid rgba(0, 200, 255, 0.25)"
                        bg="#0B152B"
                        w="100%"
                        h={{ base: "320px", sm: "400px", md: "420px" }}
                    >
                        <NextImage
                            src="/Karam-Ghanem.png"
                            alt="Karam Ghanaem"
                            fill
                            sizes="(max-width: 640px) 100vw, 360px"
                            style={{ objectFit: "cover", objectPosition: "top" }}
                            priority
                        />
                    </Box>

                    <Box
                        position="absolute"
                        bottom={{ base: "-12px", sm: "-16px" }}
                        right={{ base: "8px", sm: "-14px" }}
                        zIndex={2}
                        bg="#0B152B"
                        border="1px solid rgba(0, 200, 255, 0.25)"
                        borderRadius="xl"
                        px={{ base: 3, sm: 4 }}
                        py={{ base: 2, sm: 2.5 }}
                    >
                        <Text
                            fontSize={{ base: "lg", sm: "xl" }}
                            fontWeight="bold"
                            color="#00C8FF"
                            lineHeight="1.1"
                        >
                            1
                        </Text>
                        <Text fontSize="xs" color="#94A3B8">
                            Featured Build
                        </Text>
                    </Box>
                </Box>
            </Flex>
        </Box>
    )
}
