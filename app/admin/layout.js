"use client";

import {
  Box,
  Flex,
  VStack,
  Heading,
  Text,
  Link as ChakraLink,
  Button,
  Spinner,
} from "@chakra-ui/react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { authService } from "@/utils/api";

const NAV_ITEMS = [
  { name: "Дашборд", path: "/admin", icon: "dashboard" },
  { name: "Заявки", path: "/admin/applications", icon: "description" },
  { name: "Преподаватели", path: "/admin/teachers", icon: "school" },
  { name: "Университеты", path: "/admin/universities", icon: "account_balance" },
  { name: "Новости", path: "/admin/news", icon: "newspaper" },
  { name: "Галерея школы", path: "/admin/gallery", icon: "photo_library" },
  { name: "Медиатека", path: "/admin/media", icon: "perm_media" },
  { name: "Страницы и блоки", path: "/admin/pages", icon: "view_quilt" },
  { name: "Инструкция для админов", path: "/admin/guide", icon: "menu_book" },
];

export default function AdminLayout({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const isLoginPage = pathname === "/admin/login";

  useEffect(() => {
    if (isLoginPage) {
      setIsLoading(false);
      return;
    }

    authService
      .getMe()
      .then(() => {
        setIsAuthenticated(true);
      })
      .catch(() => {
        router.push("/admin/login");
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, [pathname, isLoginPage, router]);

  if (isLoading) {
    return (
      <Flex
        w="100vw"
        h="100vh"
        align="center"
        justify="center"
        bg="#FAF9F6"
        direction="column"
        gap={3}
      >
        <Spinner size="lg" color="#981509" />
        <Text fontSize="sm" color="#6B6154" fontWeight="500">
          Загрузка панели управления...
        </Text>
      </Flex>
    );
  }

  if (isLoginPage) {
    return (
      <Box minH="100vh" bg="#FAF9F6" color="#332B1F">
        {children}
      </Box>
    );
  }

  if (!isAuthenticated) return null;

  const handleLogout = async () => {
    try {
      await authService.logout();
      router.push("/admin/login");
    } catch (error) {
      console.error("Logout failed", error);
    }
  };

  const isRouteActive = (itemPath) =>
    pathname === itemPath ||
    (itemPath !== "/admin" && pathname.startsWith(itemPath));

  const currentNav =
    NAV_ITEMS.find((item) => isRouteActive(item.path)) || NAV_ITEMS[0];

  return (
    <Flex
      h="100vh"
      overflow="hidden"
      bg="#FAF9F6"
      color="#332B1F"
      direction="column"
    >
      {/* Mobile Top Header */}
      <Box
        display={{ base: "block", md: "none" }}
        bg="#FFFFFF"
        borderBottom="1px solid #E7E0D2"
        zIndex={100}
      >
        <Flex px={4} py={3} justify="space-between" align="center">
          <Flex align="center" gap={2.5}>
            <Box
              as="img"
              src="/ngs-logo.png"
              alt="New Generation School"
              w="34px"
              h="34px"
              objectFit="contain"
              flexShrink={0}
            />
            <Box lineHeight="1.2">
              <Text
                fontFamily="heading"
                fontWeight="700"
                fontSize="sm"
                color="#332B1F"
              >
                New Generation School
              </Text>
              <Text fontSize="11px" color="#938879">
                Панель управления
              </Text>
            </Box>
          </Flex>

          <Button
            size="sm"
            bg="#FAF9F6"
            color="#332B1F"
            border="1px solid #E7E0D2"
            borderRadius="10px"
            _hover={{ bg: "#F3EAD6" }}
            onClick={() => setMobileNavOpen((prev) => !prev)}
            px={3}
          >
            <Flex align="center" gap={1.5}>
              <Box
                as="span"
                className="material-symbols-outlined"
                fontSize="18px"
                color="#981509"
              >
                {mobileNavOpen ? "close" : "menu"}
              </Box>
              <Text fontSize="xs" fontWeight="600">
                {mobileNavOpen ? "Закрыть" : "Меню"}
              </Text>
            </Flex>
          </Button>
        </Flex>

        {mobileNavOpen && (
          <Box
            p={4}
            bg="#FAF9F6"
            borderTop="1px solid #E7E0D2"
            maxH="78vh"
            overflowY="auto"
          >
            <VStack align="stretch" gap={1.5}>
              {NAV_ITEMS.map((item) => {
                const isActive = isRouteActive(item.path);
                return (
                  <ChakraLink
                    as={Link}
                    key={item.path}
                    href={item.path}
                    onClick={() => setMobileNavOpen(false)}
                    px={3.5}
                    py={2.5}
                    borderRadius="10px"
                    bg={isActive ? "#F3EAD6" : "#FFFFFF"}
                    color={isActive ? "#332B1F" : "#6B6154"}
                    fontWeight={isActive ? "600" : "500"}
                    fontSize="sm"
                    display="flex"
                    alignItems="center"
                    gap={3}
                    border="1px solid"
                    borderColor={isActive ? "#D5CAB6" : "#E7E0D2"}
                    borderLeftWidth={isActive ? "3px" : "1px"}
                    borderLeftColor={isActive ? "#981509" : "#E7E0D2"}
                    _hover={{
                      bg: isActive ? "#F3EAD6" : "#F8F4EA",
                      textDecoration: "none",
                      color: "#332B1F",
                    }}
                  >
                    <Box
                      as="span"
                      className="material-symbols-outlined"
                      fontSize="19px"
                      color={isActive ? "#981509" : "#938879"}
                    >
                      {item.icon}
                    </Box>
                    {item.name}
                  </ChakraLink>
                );
              })}

              <Flex gap={2} mt={2} pt={2} borderTop="1px solid #E7E0D2">
                <Button
                  as={Link}
                  href="/"
                  target="_blank"
                  size="sm"
                  flex={1}
                  bg="#FFFFFF"
                  color="#332B1F"
                  border="1px solid #E7E0D2"
                  borderRadius="10px"
                  _hover={{ bg: "#F8F4EA" }}
                >
                  <Flex align="center" gap={1.5}>
                    <Box
                      as="span"
                      className="material-symbols-outlined"
                      fontSize="16px"
                    >
                      open_in_new
                    </Box>
                    <Text>Сайт школы</Text>
                  </Flex>
                </Button>
                <Button
                  size="sm"
                  flex={1}
                  bg="#FBF1F0"
                  color="#981509"
                  border="1px solid #E8B4AF"
                  borderRadius="10px"
                  _hover={{ bg: "#981509", color: "#FFFFFF" }}
                  onClick={handleLogout}
                >
                  <Flex align="center" gap={1.5}>
                    <Box
                      as="span"
                      className="material-symbols-outlined"
                      fontSize="16px"
                    >
                      logout
                    </Box>
                    <Text>Выйти</Text>
                  </Flex>
                </Button>
              </Flex>
            </VStack>
          </Box>
        )}
      </Box>

      <Flex flex={1} overflow="hidden">
        {/* Desktop Sidebar */}
        <Box
          w="268px"
          bg="#FFFFFF"
          borderRight="1px solid #E7E0D2"
          display={{ base: "none", md: "flex" }}
          flexDirection="column"
          flexShrink={0}
        >
          {/* Brand Header */}
          <ChakraLink
            as={Link}
            href="/admin"
            display="flex"
            alignItems="center"
            gap={3}
            px={5}
            py={4}
            borderBottom="1px solid #E7E0D2"
            _hover={{ textDecoration: "none", bg: "#FAF9F6" }}
            transition="background 0.15s ease"
          >
            <Box
              as="img"
              src="/ngs-logo.png"
              alt="New Generation School"
              w="40px"
              h="40px"
              objectFit="contain"
              flexShrink={0}
            />
            <Box lineHeight="1.25">
              <Text
                fontFamily="heading"
                fontWeight="700"
                fontSize="sm"
                color="#332B1F"
                letterSpacing="-0.01em"
              >
                New Generation School
              </Text>
              <Text fontSize="xs" color="#938879">
                Панель управления
              </Text>
            </Box>
          </ChakraLink>

          {/* Navigation */}
          <Box flex={1} overflowY="auto" px={3} py={4}>
            <Text
              fontSize="11px"
              fontWeight="600"
              textTransform="uppercase"
              letterSpacing="0.08em"
              color="#938879"
              px={3}
              mb={2}
            >
              Навигация
            </Text>
            <VStack align="stretch" gap={1}>
              {NAV_ITEMS.map((item) => {
                const isActive = isRouteActive(item.path);
                return (
                  <ChakraLink
                    as={Link}
                    key={item.path}
                    href={item.path}
                    position="relative"
                    px={3}
                    py={2.5}
                    borderRadius="10px"
                    bg={isActive ? "#F3EAD6" : "transparent"}
                    color={isActive ? "#332B1F" : "#6B6154"}
                    fontWeight={isActive ? "600" : "500"}
                    fontSize="sm"
                    display="flex"
                    alignItems="center"
                    gap={3}
                    transition="all 0.15s ease"
                    _hover={{
                      bg: isActive ? "#F3EAD6" : "#FAF9F6",
                      color: "#332B1F",
                      textDecoration: "none",
                    }}
                  >
                    {isActive && (
                      <Box
                        position="absolute"
                        left={0}
                        top="6px"
                        bottom="6px"
                        w="3px"
                        borderRadius="0 4px 4px 0"
                        bg="#981509"
                      />
                    )}
                    <Box
                      as="span"
                      className="material-symbols-outlined"
                      fontSize="20px"
                      color={isActive ? "#981509" : "#938879"}
                    >
                      {item.icon}
                    </Box>
                    <Text truncate>{item.name}</Text>
                  </ChakraLink>
                );
              })}
            </VStack>
          </Box>

          {/* Footer Actions */}
          <Box p={3} borderTop="1px solid #E7E0D2" bg="#FAF9F6">
            <VStack align="stretch" gap={2}>
              <Button
                as={Link}
                href="/"
                target="_blank"
                size="sm"
                w="full"
                justifyContent="flex-start"
                bg="#FFFFFF"
                color="#332B1F"
                border="1px solid #E7E0D2"
                borderRadius="10px"
                fontWeight="500"
                _hover={{ bg: "#F8F4EA", borderColor: "#D5CAB6" }}
              >
                <Flex align="center" gap={2.5}>
                  <Box
                    as="span"
                    className="material-symbols-outlined"
                    fontSize="18px"
                    color="#6B6154"
                  >
                    open_in_new
                  </Box>
                  <Text fontSize="xs">Перейти на сайт</Text>
                </Flex>
              </Button>

              <Button
                size="sm"
                w="full"
                justifyContent="flex-start"
                bg="transparent"
                color="#981509"
                borderRadius="10px"
                fontWeight="600"
                _hover={{ bg: "#FBF1F0" }}
                onClick={handleLogout}
              >
                <Flex align="center" gap={2.5}>
                  <Box
                    as="span"
                    className="material-symbols-outlined"
                    fontSize="18px"
                  >
                    logout
                  </Box>
                  <Text fontSize="xs">Выйти из системы</Text>
                </Flex>
              </Button>
            </VStack>
          </Box>
        </Box>

        {/* Main Content Column */}
        <Flex flex={1} direction="column" overflow="hidden" bg="#FAF9F6">
          {/* Desktop Crisp Header Bar */}
          <Flex
            display={{ base: "none", md: "flex" }}
            align="center"
            justify="space-between"
            px={8}
            py={3.5}
            bg="#FFFFFF"
            borderBottom="1px solid #E7E0D2"
            flexShrink={0}
          >
            <Flex align="center" gap={2.5}>
              <Box
                as="span"
                className="material-symbols-outlined"
                fontSize="20px"
                color="#981509"
              >
                {currentNav.icon}
              </Box>
              <Heading
                size="sm"
                fontFamily="heading"
                fontWeight="700"
                color="#332B1F"
                letterSpacing="-0.01em"
              >
                {currentNav.name}
              </Heading>
            </Flex>

            <Flex align="center" gap={3}>
              <Box
                px={3}
                py={1}
                borderRadius="full"
                bg="#F8F4EA"
                border="1px solid #E7E0D2"
                fontSize="xs"
                fontWeight="600"
                color="#6B6154"
              >
                NGS Architectural Suite
              </Box>
            </Flex>
          </Flex>

          {/* Scrollable Workspace */}
          <Box
            flex={1}
            overflowY="auto"
            p={{ base: 4, sm: 6, md: 8 }}
            position="relative"
          >
            <Box maxW="1400px" mx="auto">
              {children}
            </Box>
          </Box>
        </Flex>
      </Flex>
    </Flex>
  );
}
