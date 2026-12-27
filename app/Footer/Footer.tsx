import React from "react";
import {
    Box,
    Button,
    Container,
    Flex,
    Heading,
    HStack,
    Separator,
    Stack,
    Text,
} from "@chakra-ui/react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { FiMail } from "react-icons/fi";

export function Footer() {
    return (
        <Box
            as="footer"
            bg="#050C1B"
            color="#E2E8F0"
            borderTopWidth="1px"
            borderColor="rgba(148, 163, 184, 0.14)"
            pt={{ base: 12, sm: 14, md: 16 }}
            pb={{ base: 8, sm: 10 }}
            px={{ base: 4, sm: 6, md: 8, lg: 10 }}
            overflowX="clip"
            w="100%"
        >
            <Container maxW="1200px" px={0}>
                {/* الجزء العلوي: CTA */}
                <Flex
                    direction={{ base: "column", lg: "row" }}
                    align={{ base: "flex-start", lg: "center" }}
                    justify="space-between"
                    gap={{ base: 6, lg: 8 }}
                    pb={{ base: 10, md: 12 }}
                >
                    <Stack gap={2.5} maxW="640px" minW={0}>
                        <Text
                            fontSize="xs"
                            fontWeight="semibold"
                            letterSpacing="0.14em"
                            textTransform="uppercase"
                            color="#00C8FF"
                        >
                            NOW BOOKING
                        </Text>

                        <Heading
                            as="h2"
                            fontSize={{ base: "2xl", sm: "3xl", md: "4xl" }}
                            fontWeight="bold"
                            fontFamily="Georgia, serif"
                            color="#F8FAFC"
                            lineHeight="1.2"
                            overflowWrap="anywhere"
                        >
                            Let&apos;s build the next{" "}
                            <Text
                                as="span"
                                bgGradient="to-r"
                                gradientFrom="#00C8FF"
                                gradientTo="#2563EB"
                                bgClip="text"
                                color="transparent"
                            >
                                impactful
                            </Text>{" "}
                            release.
                        </Heading>

                        <Text
                            fontSize={{ base: "sm", sm: "md" }}
                            color="#94A3B8"
                            fontFamily="Georgia, serif"
                            lineHeight="1.7"
                        >
                            Based in Jableh, Latakia, Syria — collaborating remotely on
                            Next.js &amp; TypeScript products, design systems, and
                            full-stack launches.
                        </Text>
                    </Stack>

                    <Flex
                        gap={3}
                        direction={{ base: "column", sm: "row" }}
                        w={{ base: "100%", sm: "auto" }}
                        flexShrink={0}
                    >
                        <Button
                            asChild
                            size="lg"
                            px={6}
                            bgGradient="to-r"
                            gradientFrom="#00C8FF"
                            gradientTo="#2563EB"
                            color="#050C1B"
                            fontWeight="semibold"
                            _hover={{ opacity: 0.94 }}
                        >
                            <a href="/#contact">Book a Call</a>
                        </Button>

                        <Button
                            asChild
                            size="lg"
                            px={6}
                            variant="outline"
                            bg="#081122"
                            borderColor="rgba(0, 200, 255, 0.35)"
                            color="#00C8FF"
                            _hover={{
                                bg: "rgba(0, 200, 255, 0.08)",
                                borderColor: "#00C8FF",
                            }}
                        >
                            <a href="/Karam_Ghanem_FullStack_CV.pdf" download>
                                Download CV
                            </a>
                        </Button>
                    </Flex>
                </Flex>

                <Separator borderColor="rgba(148, 163, 184, 0.16)" />

                {/* الجزء السفلي: الحقوق + الأيقونات */}
                <Flex
                    direction={{ base: "column", sm: "row" }}
                    align={{ base: "flex-start", sm: "center" }}
                    justify="space-between"
                    gap={4}
                    pt={{ base: 6, md: 8 }}
                >
                    <Text
                        fontSize={{ base: "xs", sm: "sm" }}
                        color="#94A3B8"
                        overflowWrap="anywhere"
                    >
                        © 2026 Karam Ghanem. Built with Next.js, TypeScript &amp; Chakra UI.
                    </Text>

                    <HStack gap={2.5} flexShrink={0}>
                        <Box
                            asChild
                            w="40px"
                            h="40px"
                            borderRadius="lg"
                            bg="#0B152B"
                            borderWidth="1px"
                            borderColor="rgba(148, 163, 184, 0.2)"
                            color="#94A3B8"
                            display="flex"
                            alignItems="center"
                            justifyContent="center"
                            transition="all 0.2s ease"
                            _hover={{
                                color: "#00C8FF",
                                borderColor: "rgba(0, 200, 255, 0.55)",
                                bg: "#0D1A34",
                            }}
                        >
                            <a
                                href="https://github.com/Karam-Ghanem"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="GitHub"
                            >
                                <FaGithub size={17} />
                            </a>
                        </Box>

                        <Box
                            asChild
                            w="40px"
                            h="40px"
                            borderRadius="lg"
                            bg="#0B152B"
                            borderWidth="1px"
                            borderColor="rgba(148, 163, 184, 0.2)"
                            color="#94A3B8"
                            display="flex"
                            alignItems="center"
                            justifyContent="center"
                            transition="all 0.2s ease"
                            _hover={{
                                color: "#00C8FF",
                                borderColor: "rgba(0, 200, 255, 0.55)",
                                bg: "#0D1A34",
                            }}
                        >
                            <a
                                href="https://www.linkedin.com/in/karam-ghanem-5a032322b"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="LinkedIn"
                            >
                                <FaLinkedinIn size={16} />
                            </a>
                        </Box>

                        <Box
                            asChild
                            w="40px"
                            h="40px"
                            borderRadius="lg"
                            bg="#0B152B"
                            borderWidth="1px"
                            borderColor="rgba(148, 163, 184, 0.2)"
                            color="#94A3B8"
                            display="flex"
                            alignItems="center"
                            justifyContent="center"
                            transition="all 0.2s ease"
                            _hover={{
                                color: "#00C8FF",
                                borderColor: "rgba(0, 200, 255, 0.55)",
                                bg: "#0D1A34",
                            }}
                        >
                            <a href="mailto:karamghanem34@gmail.com" aria-label="Email">
                                <FiMail size={17} />
                            </a>
                        </Box>
                    </HStack>
                </Flex>
            </Container>
        </Box>
    );
}
