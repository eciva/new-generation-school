"use client";

import {
  Box,
  Flex,
  SimpleGrid,
  Heading,
  Text,
  VStack,
  HStack,
  Button,
  Spinner,
  Badge,
} from "@chakra-ui/react";
import { useEffect, useState } from "react";
import Link from "next/link";
import {
  newsService,
  pagesService,
  mediaService,
  applicationsService,
  teachersService,
} from "@/utils/api";

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    news: 0,
    pages: 1,
    media: 0,
    applications: 0,
    newApplications: 0,
    teachers: 10,
    universities: 12,
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const results = await Promise.allSettled([
          newsService.getAllNews(),
          pagesService.getAllPages(),
          mediaService.getAllMedia(),
          applicationsService.getAllApplications(),
          teachersService.getAllAdmin(),
        ]);

        const newsRes =
          results[0].status === "fulfilled" ? results[0].value : null;
        const pagesRes =
          results[1].status === "fulfilled" ? results[1].value : null;
        const mediaRes =
          results[2].status === "fulfilled" ? results[2].value : null;
        const appsRes =
          results[3].status === "fulfilled" ? results[3].value : null;
        const teachersRes =
          results[4].status === "fulfilled" ? results[4].value : null;

        const apps = Array.isArray(appsRes?.data) ? appsRes.data : [];
        const newApps = apps.filter((a) => a && a.status === "NEW").length;

        let uniCount = 12;
        if (typeof window !== "undefined") {
          try {
            const stored = localStorage.getItem("ngs_custom_universities");
            if (stored) {
              const parsed = JSON.parse(stored);
              if (Array.isArray(parsed)) uniCount = parsed.length;
            }
          } catch (e) {}
        }

        setStats({
          news: Array.isArray(newsRes?.data) ? newsRes.data.length : 4,
          pages: Array.isArray(pagesRes?.data) ? pagesRes.data.length : 1,
          media: Array.isArray(mediaRes?.data) ? mediaRes.data.length : 0,
          applications: apps.length,
          newApplications: newApps,
          teachers: Array.isArray(teachersRes?.data)
            ? teachersRes.data.length
            : 10,
          universities: uniCount,
        });
      } catch (error) {
        console.error("Failed to load stats", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (isLoading) {
    return (
      <Flex h="300px" align="center" justify="center">
        <Spinner size="lg" color="#981509" />
      </Flex>
    );
  }

  const kpiCards = [
    {
      href: "/admin/applications",
      label: "Заявки родителей",
      value: stats.applications,
      meta: "Обработка лидов",
      icon: "description",
      badge: stats.newApplications > 0 ? `+${stats.newApplications} новых` : null,
      accent: true,
    },
    {
      href: "/admin/teachers",
      label: "Педагогический состав",
      value: stats.teachers,
      meta: "Учителя и кафедры",
      icon: "school",
    },
    {
      href: "/admin/universities",
      label: "Университеты",
      value: stats.universities,
      meta: "Гранты и вузы",
      icon: "account_balance",
    },
    {
      href: "/admin/news",
      label: "Новости школы",
      value: stats.news,
      meta: "Статьи и анонсы",
      icon: "newspaper",
    },
  ];

  const quickActions = [
    {
      href: "/admin/gallery",
      icon: "photo_library",
      title: "Галерея школы",
      desc: "Загрузка фото оборудования, классов, спортзала и автовоспроизводимых видеороликов.",
      meta: "Медиа-витрина",
    },
    {
      href: "/admin/pages",
      icon: "view_quilt",
      title: "Блоки страниц",
      desc: "Управление разделами главной страницы, изменение порядка и видимости блоков.",
      meta: `${stats.pages} стр. в системе`,
    },
    {
      href: "/admin/media",
      icon: "perm_media",
      title: "Медиатека",
      desc: "Централизованное хранилище изображений и ссылок для новостей и CMS-секций.",
      meta: `${stats.media} файлов`,
    },
  ];

  return (
    <VStack align="stretch" gap={6}>
      {/* Hero Banner */}
      <Box
        bg="#FFFFFF"
        borderRadius="16px"
        border="1px solid #E7E0D2"
        overflow="hidden"
        boxShadow="0 4px 18px -8px rgba(51, 43, 31, 0.06)"
      >
        <Box h="4px" w="full" bg="#981509" />
        <Flex
          p={{ base: 5, md: 6 }}
          justify="space-between"
          align="center"
          flexWrap="wrap"
          gap={4}
        >
          <Box>
            <HStack gap={2.5} mb={2} flexWrap="wrap">
              <Badge
                bg="#F3EAD6"
                color="#332B1F"
                border="1px solid #E7E0D2"
                px={2.5}
                py={0.5}
                borderRadius="6px"
                fontSize="11px"
                fontWeight="700"
                letterSpacing="0.04em"
              >
                NGS ADMIN CENTER
              </Badge>
              <Text fontSize="xs" color="#938879" fontWeight="500">
                Защищенный шлюз управления порталом
              </Text>
            </HStack>
            <Heading
              size="lg"
              fontFamily="heading"
              fontWeight="700"
              color="#332B1F"
              letterSpacing="-0.02em"
              mb={1}
            >
              Панель управления школой
            </Heading>
            <Text color="#6B6154" fontSize="sm">
              Контроль заявок родителей, педагогического состава, каталога вузов и медиа-контента
            </Text>
          </Box>

          <HStack gap={2.5} flexWrap="wrap">
            <Button
              as={Link}
              href="/admin/news/create"
              bg="#981509"
              color="#FFFFFF"
              size="sm"
              borderRadius="10px"
              px={4}
              _hover={{ bg: "#7C1006" }}
            >
              <Flex align="center" gap={1.5}>
                <Box
                  as="span"
                  className="material-symbols-outlined"
                  fontSize="18px"
                >
                  add
                </Box>
                <Text>Новая публикация</Text>
              </Flex>
            </Button>

            <Button
              as={Link}
              href="/admin/guide"
              bg="#FFFFFF"
              color="#332B1F"
              border="1px solid #E7E0D2"
              size="sm"
              borderRadius="10px"
              px={4}
              _hover={{ bg: "#FAF9F6", borderColor: "#D5CAB6" }}
            >
              <Flex align="center" gap={1.5}>
                <Box
                  as="span"
                  className="material-symbols-outlined"
                  fontSize="18px"
                  color="#981509"
                >
                  menu_book
                </Box>
                <Text>Руководство</Text>
              </Flex>
            </Button>
          </HStack>
        </Flex>
      </Box>

      {/* KPI Strip */}
      <SimpleGrid columns={{ base: 1, sm: 2, xl: 4 }} gap={4}>
        {kpiCards.map((card) => (
          <Box
            key={card.href}
            as={Link}
            href={card.href}
            p={5}
            bg="#FFFFFF"
            borderRadius="14px"
            border="1px solid #E7E0D2"
            boxShadow="0 2px 10px -4px rgba(51, 43, 31, 0.05)"
            _hover={{
              borderColor: "#D5CAB6",
              bg: "#FAF9F6",
              transform: "translateY(-2px)",
              textDecoration: "none",
            }}
            transition="all 0.2s ease"
            display="flex"
            flexDirection="column"
            justifyContent="space-between"
          >
            <Flex justify="space-between" align="center" mb={3}>
              <Text
                fontSize="xs"
                fontWeight="600"
                textTransform="uppercase"
                letterSpacing="0.06em"
                color="#938879"
              >
                {card.label}
              </Text>
              <Flex
                w="36px"
                h="36px"
                borderRadius="10px"
                bg={card.accent ? "#FBF1F0" : "#F3EAD6"}
                align="center"
                justify="center"
              >
                <Box
                  as="span"
                  className="material-symbols-outlined"
                  fontSize="20px"
                  color={card.accent ? "#981509" : "#332B1F"}
                >
                  {card.icon}
                </Box>
              </Flex>
            </Flex>

            <Flex align="baseline" justify="space-between" gap={2}>
              <Text
                fontSize="3xl"
                fontWeight="700"
                fontFamily="heading"
                color="#332B1F"
                style={{ fontVariantNumeric: "tabular-nums" }}
              >
                {card.value}
              </Text>
              {card.badge && (
                <Badge
                  bg="#FBF1F0"
                  color="#981509"
                  border="1px solid #E8B4AF"
                  px={2.5}
                  py={0.5}
                  borderRadius="full"
                  fontSize="xs"
                  fontWeight="700"
                >
                  {card.badge}
                </Badge>
              )}
            </Flex>

            <Flex
              align="center"
              justify="space-between"
              mt={3}
              pt={2.5}
              borderTop="1px solid #F3EAD6"
            >
              <Text fontSize="xs" color="#6B6154" fontWeight="500">
                {card.meta}
              </Text>
              <Box
                as="span"
                className="material-symbols-outlined"
                fontSize="16px"
                color="#981509"
              >
                arrow_forward
              </Box>
            </Flex>
          </Box>
        ))}
      </SimpleGrid>

      {/* Quick Navigation Modules */}
      <Box>
        <Text
          fontSize="xs"
          fontWeight="600"
          textTransform="uppercase"
          letterSpacing="0.08em"
          color="#6B6154"
          mb={3}
        >
          Модули управления контентом
        </Text>
        <SimpleGrid columns={{ base: 1, md: 3 }} gap={4}>
          {quickActions.map((item) => (
            <Box
              key={item.href}
              as={Link}
              href={item.href}
              p={5}
              bg="#FFFFFF"
              borderRadius="14px"
              border="1px solid #E7E0D2"
              boxShadow="0 2px 10px -4px rgba(51, 43, 31, 0.05)"
              _hover={{
                borderColor: "#981509",
                transform: "translateY(-2px)",
                textDecoration: "none",
              }}
              transition="all 0.2s ease"
              display="flex"
              flexDirection="column"
              justifyContent="space-between"
            >
              <Box>
                <Flex align="center" justify="space-between" mb={3.5}>
                  <Flex align="center" gap={3}>
                    <Flex
                      w="40px"
                      h="40px"
                      borderRadius="10px"
                      bg="#F3EAD6"
                      color="#332B1F"
                      align="center"
                      justify="center"
                    >
                      <Box
                        as="span"
                        className="material-symbols-outlined"
                        fontSize="21px"
                      >
                        {item.icon}
                      </Box>
                    </Flex>
                    <Heading
                      size="sm"
                      fontFamily="heading"
                      fontWeight="700"
                      color="#332B1F"
                    >
                      {item.title}
                    </Heading>
                  </Flex>
                  <Box
                    as="span"
                    className="material-symbols-outlined"
                    fontSize="18px"
                    color="#938879"
                  >
                    north_east
                  </Box>
                </Flex>
                <Text fontSize="xs" color="#6B6154" lineHeight="1.6">
                  {item.desc}
                </Text>
              </Box>

              <Text
                mt={4}
                pt={3}
                borderTop="1px solid #F3EAD6"
                fontSize="11px"
                fontWeight="600"
                color="#938879"
                textTransform="uppercase"
                letterSpacing="0.05em"
                style={{ fontVariantNumeric: "tabular-nums" }}
              >
                {item.meta}
              </Text>
            </Box>
          ))}
        </SimpleGrid>
      </Box>
    </VStack>
  );
}
