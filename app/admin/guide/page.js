"use client";

import {
  Box,
  Heading,
  Text,
  Flex,
  SimpleGrid,
  HStack,
  Badge,
  Button,
} from "@chakra-ui/react";
import Link from "next/link";
import { useState } from "react";

const SECTIONS = [
  {
    id: "leads",
    title: "1. Обработка заявок родителей",
    icon: "description",
    badge: "Ежедневно",
    badgeVariant: "crimson",
    desc: "Прием и фиксация обращений с форм записи на консультацию, поступление и экскурсии по школе.",
    steps: [
      {
        title: "Просмотр входящих заявок",
        text: "Перейдите в раздел «Заявки». Вверху отображается счетчик новых обращений с бордовым индикатором.",
      },
      {
        title: "Фильтрация и поиск",
        text: "Используйте быстрые табы «Новые», «В обработке», «Завершенные» или строку поиска по имени родителя и номеру телефона.",
      },
      {
        title: "Копирование контактов",
        text: "Нажмите кнопку «Детали» для просмотра полного сообщения, класса ребенка и нажмите «Скопировать номер» для быстрого звонка.",
      },
      {
        title: "Смена статуса",
        text: "После звонка переведите статус из «Новая» в «В обработке». После подтверждения зачисления выберите «Завершена».",
      },
    ],
    link: "/admin/applications",
    linkText: "Перейти к заявкам",
  },
  {
    id: "teachers",
    title: "2. Педагогический состав и руководство",
    icon: "school",
    badge: "Кадры",
    badgeVariant: "parchment",
    desc: "Управление карточками учителей, квалификацией, кафедрами и фотографиями.",
    steps: [
      {
        title: "Первая карточка (Директор)",
        text: "Первой карточкой с порядком #1 установлена Галина Алексеевна (Учредитель и директор). Не удаляйте ее порядок, чтобы директор всегда оставался во главе команды.",
      },
      {
        title: "Добавление нового педагога",
        text: "Нажмите «Добавить учителя», укажите ФИО, предмет, должность/звание, выберите кафедру и заполните достижения/стаж.",
      },
      {
        title: "Установка фотографии",
        text: "Вы можете загрузить файл с компьютера (кнопка «Загрузить»), вставить прямую ссылку на фото или выбрать один из заготовленных пресетов.",
      },
      {
        title: "Кафедры и фильтрация",
        text: "Каждый учитель привязан к кафедре (Руководство, Точные науки, Cambridge, Начальная школа, Спорт), что позволяет родителям удобно фильтровать состав на сайте.",
      },
    ],
    link: "/admin/teachers",
    linkText: "Управление учителями",
  },
  {
    id: "universities",
    title: "3. Университеты поступления выпускников",
    icon: "account_balance",
    badge: "Академика",
    badgeVariant: "parchment",
    desc: "Каталог мировых вузов (Ivy League, Оксфорд, Кембридж, Сингапур) и грантов.",
    steps: [
      {
        title: "Добавление университета",
        text: "В разделе «Университеты» нажмите «Добавить вуз». Укажите наименование (например, Stanford University), страну, город и мировой рейтинг QS.",
      },
      {
        title: "Указание стипендий и грантов",
        text: "В поле «Стипендия» укажите размер финансирования (например, «Full Ride $82,000/год» или «Президентский грант»). Это привлекает родителей сильными академическими результатами школы.",
      },
      {
        title: "Специальности",
        text: "Перечислите направления через запятую (например, Computer Science, Economics, Biomedicine).",
      },
    ],
    link: "/admin/universities",
    linkText: "Каталог университетов",
  },
  {
    id: "gallery",
    title: "4. Галерея современной среды и жизни школы",
    icon: "photo_library",
    badge: "Медиа",
    badgeVariant: "positive",
    desc: "Публикация атмосферных фотографий и видеороликов кабинетов, лабораторий и спорта.",
    steps: [
      {
        title: "Форматы медиа",
        text: "Поддерживаются как фотографии (JPG, PNG, WEBP), так и видеоролики (MP4, WebM).",
      },
      {
        title: "Автовоспроизведение видео",
        text: "Видеоролики в галерее запускаются автоматически без звука (loop & muted), создавая динамичный эффект присутствия в школе.",
      },
      {
        title: "Опция «Выводить в топ» (Featured)",
        text: "При включении галочки Featured объект занимает увеличенный акцентный блок (2x2 или 2x1) в интерактивной Bento-сетке галереи.",
      },
      {
        title: "Категории",
        text: "Разбивайте материалы по категориям: «Территория и архитектура», «Лаборатории и IT», «Классы и аудитории», «Спорт и здоровье», «Жизнь школы».",
      },
    ],
    link: "/admin/gallery",
    linkText: "Перейти в галерею",
  },
  {
    id: "news",
    title: "5. Публикация новостей и событий",
    icon: "newspaper",
    badge: "Пресс-центр",
    badgeVariant: "warning",
    desc: "Освещение олимпиад, праздников, открытых уроков и поездок школьников.",
    steps: [
      {
        title: "Создание статьи",
        text: "Нажмите «Добавить новость», укажите заголовок (URL slug генерируется автоматически), выберите категорию (Новость, Мероприятие, Олимпиада, Достижения).",
      },
      {
        title: "Обложка статьи",
        text: "Загрузите широкоформатное фото высокого качества. Оно будет отображаться в карточке анонса и в заголовке статьи.",
      },
      {
        title: "Публикация",
        text: "Переключатель «Опубликовать сразу на сайте» позволяет сохранить материал как черновик или мгновенно вывести на сайт.",
      },
    ],
    link: "/admin/news",
    linkText: "Управление новостями",
  },
  {
    id: "security",
    title: "6. Безопасность и правила доступа",
    icon: "security",
    badge: "Безопасность",
    badgeVariant: "positive",
    desc: "Контроль учетных записей администраторов и журнал аудита.",
    steps: [
      {
        title: "Учетные записи",
        text: "Каждому администратору школы выдается персональный логин и стойкий пароль. Никогда не передавайте пароль третьим лицам.",
      },
      {
        title: "Аудит действий",
        text: "Все входы в систему, изменения статусов заявок, добавление и удаление записей регистрируются в системном журнале безопасности.",
      },
      {
        title: "Защита от перебора",
        text: "При многократном неверном вводе пароля IP-адрес автоматически временно блокируется системой защиты.",
      },
    ],
    link: "/admin",
    linkText: "На главный дашборд",
  },
];

const getBadgeStyles = (variant) => {
  switch (variant) {
    case "crimson":
      return { bg: "#FBF1F0", color: "#981509", borderColor: "#E8B4AF" };
    case "positive":
      return { bg: "#EEF7F2", color: "#1F6E43", borderColor: "#C6E6D4" };
    case "warning":
      return { bg: "#FDF6E9", color: "#9A5B13", borderColor: "#EED8AE" };
    default:
      return { bg: "#F3EAD6", color: "#332B1F", borderColor: "#E7E0D2" };
  }
};

export default function AdminGuidePage() {
  const [activeTab, setActiveTab] = useState(SECTIONS[0].id);

  const currentSection =
    SECTIONS.find((s) => s.id === activeTab) || SECTIONS[0];
  const badgeStyle = getBadgeStyles(currentSection.badgeVariant);

  return (
    <Box maxW="1200px" mx="auto">
      {/* Header Banner */}
      <Box
        bg="#332B1F"
        color="#FAF9F6"
        borderRadius="16px"
        border="1px solid #4E4333"
        mb={6}
        overflow="hidden"
        boxShadow="0 16px 38px -18px rgba(51, 43, 31, 0.3)"
      >
        <Box h="5px" w="full" bg="#981509" />
        <Flex
          p={{ base: 6, md: 8 }}
          justify="space-between"
          align="center"
          flexWrap="wrap"
          gap={4}
        >
          <Box>
            <HStack gap={2.5} mb={2.5} flexWrap="wrap">
              <Badge
                bg="#981509"
                color="#FFFFFF"
                px={2.5}
                py={0.5}
                borderRadius="6px"
                fontSize="11px"
                fontWeight="700"
                letterSpacing="0.06em"
              >
                NEW GENERATION SCHOOL
              </Badge>
              <Text fontSize="xs" color="#D5CAB6">
                Версия системы: 2.4 Enterprise
              </Text>
            </HStack>
            <Heading
              size="lg"
              fontFamily="heading"
              fontWeight="700"
              color="#FFFFFF"
              letterSpacing="-0.02em"
              mb={2}
            >
              Инструкция и руководство администратора
            </Heading>
            <Text color="#D5CAB6" fontSize="sm" maxW="700px" lineHeight="1.6">
              Подробное руководство по управлению школьным порталом NGS: прием
              заявок, модерация новостей, редактирование педагогического
              состава, вузов и галереи школы.
            </Text>
          </Box>

          <Button
            as={Link}
            href="/"
            target="_blank"
            bg="#FAF9F6"
            color="#332B1F"
            borderRadius="10px"
            size="sm"
            px={4}
            _hover={{ bg: "#F3EAD6", textDecoration: "none" }}
          >
            <Flex align="center" gap={1.5}>
              <Text fontWeight="600">Открыть сайт школы</Text>
              <Box
                as="span"
                className="material-symbols-outlined"
                fontSize="17px"
                color="#981509"
              >
                open_in_new
              </Box>
            </Flex>
          </Button>
        </Flex>
      </Box>

      {/* Navigation Pills */}
      <Flex
        bg="#FFFFFF"
        p={3}
        borderRadius="14px"
        border="1px solid #E7E0D2"
        gap={1.5}
        mb={6}
        overflowX="auto"
      >
        {SECTIONS.map((sec) => {
          const active = activeTab === sec.id;
          return (
            <Button
              key={sec.id}
              size="sm"
              borderRadius="10px"
              bg={active ? "#332B1F" : "transparent"}
              color={active ? "#FFFFFF" : "#6B6154"}
              fontWeight={active ? "600" : "500"}
              _hover={{
                bg: active ? "#4A3F2F" : "#FAF9F6",
                color: active ? "#FFFFFF" : "#332B1F",
              }}
              onClick={() => setActiveTab(sec.id)}
              flexShrink={0}
            >
              <Flex align="center" gap={2}>
                <Box
                  as="span"
                  className="material-symbols-outlined"
                  fontSize="18px"
                  color={active ? "#F3EAD6" : "#938879"}
                >
                  {sec.icon}
                </Box>
                <Text>{sec.title.split(". ")[1]}</Text>
              </Flex>
            </Button>
          );
        })}
      </Flex>

      {/* Active Section Detail Card */}
      <Box
        bg="#FFFFFF"
        p={{ base: 5, md: 8 }}
        borderRadius="16px"
        border="1px solid #E7E0D2"
        boxShadow="0 2px 10px -4px rgba(51, 43, 31, 0.05)"
        mb={8}
      >
        <Flex
          justify="space-between"
          align="flex-start"
          mb={6}
          pb={5}
          borderBottom="1px solid #E7E0D2"
          flexWrap="wrap"
          gap={4}
        >
          <Box>
            <HStack gap={3} mb={2} flexWrap="wrap">
              <Flex
                w="42px"
                h="42px"
                borderRadius="12px"
                bg="#F3EAD6"
                color="#981509"
                align="center"
                justify="center"
              >
                <Box
                  as="span"
                  className="material-symbols-outlined"
                  fontSize="22px"
                >
                  {currentSection.icon}
                </Box>
              </Flex>
              <Heading
                size="md"
                fontFamily="heading"
                fontWeight="700"
                color="#332B1F"
              >
                {currentSection.title}
              </Heading>
              <Badge
                bg={badgeStyle.bg}
                color={badgeStyle.color}
                border="1px solid"
                borderColor={badgeStyle.borderColor}
                px={2.5}
                py={0.5}
                borderRadius="6px"
                fontSize="11px"
                fontWeight="600"
              >
                {currentSection.badge}
              </Badge>
            </HStack>
            <Text color="#6B6154" fontSize="sm">
              {currentSection.desc}
            </Text>
          </Box>

          <Button
            as={Link}
            href={currentSection.link}
            bg="#981509"
            color="#FFFFFF"
            size="sm"
            borderRadius="10px"
            px={4}
            _hover={{ bg: "#7C1006", textDecoration: "none" }}
          >
            <Flex align="center" gap={1.5}>
              <Text>{currentSection.linkText}</Text>
              <Box
                as="span"
                className="material-symbols-outlined"
                fontSize="17px"
              >
                arrow_forward
              </Box>
            </Flex>
          </Button>
        </Flex>

        {/* Steps Grid */}
        <SimpleGrid columns={{ base: 1, md: 2 }} gap={4}>
          {currentSection.steps.map((step, idx) => (
            <Box
              key={idx}
              p={5}
              bg="#FAF9F6"
              borderRadius="12px"
              border="1px solid #E7E0D2"
              position="relative"
            >
              <Flex align="center" gap={3} mb={2}>
                <Flex
                  w="28px"
                  h="28px"
                  borderRadius="8px"
                  bg="#332B1F"
                  color="#FAF9F6"
                  align="center"
                  justify="center"
                  fontSize="xs"
                  fontWeight="700"
                  flexShrink={0}
                  style={{ fontVariantNumeric: "tabular-nums" }}
                >
                  {idx + 1}
                </Flex>
                <Heading
                  size="xs"
                  fontFamily="heading"
                  fontWeight="700"
                  color="#332B1F"
                >
                  {step.title}
                </Heading>
              </Flex>
              <Text fontSize="xs" color="#6B6154" lineHeight="1.65" pl="40px">
                {step.text}
              </Text>
            </Box>
          ))}
        </SimpleGrid>
      </Box>
    </Box>
  );
}
