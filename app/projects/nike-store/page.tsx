import type { Metadata } from "next";
import { Box, Container, Heading, Stack, Text } from "@chakra-ui/react";

export const metadata: Metadata = {
  title: "Nike Store case study | Karam Ghanem",
  description: "How the Nike Store full-stack e-commerce project was built.",
};

const sections: { title: string; points: string[] }[] = [
  { title: "Features", points: [
    "Storefront with search, filtering, cart, favorites, coupons and reviews.",
    "Map-based checkout, order history and return requests. Payment is simulated.",
    "Admin dashboard for products, stock, discounts, coupons, orders, returns and users.",
    "Gemini assistant that takes Arabic or English requests and suggests products from the database.",
  ] },
  { title: "Engineering decisions", points: [
    "No overselling: orders run in a transaction with conditional stock decrements, and return 409 when stock is insufficient.",
    "No duplicate orders: an Idempotency-Key header makes retries safe.",
    "Prices are computed on the server, and each order item stores the price at purchase.",
    "Product listings are cached in Upstash Redis and invalidated by bumping a version key.",
    "Sliding-window rate limits protect product listing, orders and coupons.",
  ] },
  { title: "Stack", points: [
    "Next.js App Router, React, TypeScript, Chakra UI, Tailwind CSS, TanStack Query.",
    "API Routes, Prisma ORM, MySQL, Zod, NextAuth with Google sign-in.",
    "Docker, Docker Compose and Vercel.",
  ] },
];

const links = [
  ["Live demo", "https://nike-store-fullstack.vercel.app/"],
  ["Source code", "https://github.com/Karam-Ghanem/nike-store-fullstack"],
  ["Back to projects", "/#projects"],
];

export default function NikeStorePage() {
  return (
    <Box bg="#050C1B" color="#CBD5E1" py={{ base: 12, md: 20 }} px={4}>
      <Container maxW="760px" px={0}>
        <Stack gap={10}>
          <Stack gap={4}>
            <Heading as="h1" size="3xl" color="#F8FAFC">Nike Store: full-stack e-commerce</Heading>
            <Text lineHeight="1.8">An e-commerce application with a customer storefront, an admin dashboard and an AI shopping assistant.</Text>
            <Text fontSize="sm" color="#94A3B8">Educational portfolio project, not affiliated with or endorsed by Nike, Inc.</Text>
            <Box display="flex" flexWrap="wrap" gap={5}>
              {links.map(([label, href]) => (
                <a key={href} href={href} style={{ color: "#00C8FF", fontWeight: 600 }}>{label}</a>
              ))}
            </Box>
          </Stack>
          {sections.map((s) => (
            <Stack key={s.title} gap={3}>
              <Heading as="h2" size="xl" color="#F8FAFC">{s.title}</Heading>
              <Box as="ul" pl={5} listStyleType="disc" lineHeight="1.8">
                {s.points.map((p) => <li key={p}>{p}</li>)}
              </Box>
            </Stack>
          ))}
        </Stack>
      </Container>
    </Box>
  );
}
