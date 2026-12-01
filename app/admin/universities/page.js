"use client";

import {
  Box,
  Heading,
  Text,
  Flex,
  SimpleGrid,
  Button,
  Badge,
  Input,
  HStack,
  Spinner,
} from "@chakra-ui/react";
import { useState, useEffect } from "react";
import AdminToast, { useAdminToast } from "@/components/admin/AdminToast";

const REGIONS = [
  { id: "all", label: "Все регионы" },
  { id: "usa", label: "США (Ivy League & Top US)" },
  { id: "europe", label: "Великобритания и Европа" },
  { id: "asia", label: "Азия и Сингапур" },
  { id: "uzbekistan", label: "Международные вузы в Ташкенте" },
];

const INITIAL_UNIVERSITIES = [
  {
    id: 1,
    name: "Harvard University",
    country: "США",
    region: "usa",
    city: "Кембридж, Массачусетс",
    ranking: "QS #4 в мире",
    majors: ["Computer Science", "Economics", "Applied Mathematics"],
    scholarship: "Full Ride ($82,000/год)",
    color: "#A51C30",
    graduates: "3 выпускника",
    logoLetter: "H",
    logoUrl: "",
  },
  {
    id: 2,
    name: "University of Oxford",
    country: "Великобритания",
    region: "europe",
    city: "Оксфорд",
    ranking: "QS #3 в мире",
    majors: ["Philosophy, Politics and Economics", "Biomedical Sciences"],
    scholarship: "Clarendon Scholarship",
    color: "#002147",
    graduates: "2 выпускника",
    logoLetter: "O",
    logoUrl: "",
  },
  {
    id: 3,
    name: "University of Cambridge",
    country: "Великобритания",
    region: "europe",
    city: "Кембридж",
    ranking: "QS #2 в мире",
    majors: ["Natural Sciences", "Engineering", "Mathematics"],
    scholarship: "Cambridge Trust Grant",
    color: "#D6083B",
    graduates: "3 выпускника",
    logoLetter: "C",
    logoUrl: "",
  },
  {
    id: 4,
    name: "MIT (Massachusetts Institute of Technology)",
    country: "США",
    region: "usa",
    city: "Бостон, Массачусетс",
    ranking: "QS #1 в мире",
    majors: ["Artificial Intelligence & CS", "Robotics Engineering"],
    scholarship: "Need-based Grant ($78,000/год)",
    color: "#7B1113",
    graduates: "2 выпускника",
    logoLetter: "M",
    logoUrl: "",
  },
  {
    id: 5,
    name: "Stanford University",
    country: "США",
    region: "usa",
    city: "Пало-Альто, Калифорния",
    ranking: "QS #5 в мире",
    majors: ["Management Science & Engineering", "Computer Systems"],
    scholarship: "Knight-Hennessy Scholars",
    color: "#8C1515",
    graduates: "2 выпускника",
    logoLetter: "S",
    logoUrl: "",
  },
  {
    id: 6,
    name: "Imperial College London",
    country: "Великобритания",
    region: "europe",
    city: "Лондон",
    ranking: "QS #6 в мире",
    majors: ["Computing (Software Engineering)", "Civil Engineering"],
    scholarship: "President's Undergraduate Scholarship",
    color: "#003E74",
    graduates: "4 выпускника",
    logoLetter: "I",
    logoUrl: "",
  },
  {
    id: 7,
    name: "National University of Singapore (NUS)",
    country: "Сингапур",
    region: "asia",
    city: "Сингапур",
    ranking: "QS #8 в мире",
    majors: ["Data Science & Analytics", "Business Administration"],
    scholarship: "ASEAN Undergraduate Grant",
    color: "#EF7C00",
    graduates: "3 выпускника",
    logoLetter: "N",
    logoUrl: "",
  },
  {
    id: 8,
    name: "New York University (NYU Abu Dhabi)",
    country: "ОАЭ / США",
    region: "asia",
    city: "Абу-Даби",
    ranking: "Top Global",
    majors: ["Interactive Media", "Economics & Finance"],
    scholarship: "Full Tuition + Housing ($85,000/год)",
    color: "#57068C",
    graduates: "5 выпускников",
    logoLetter: "NYU",
    logoUrl: "",
  },
  {
    id: 9,
    name: "KAIST (Korea Advanced Institute of Science and Tech)",
    country: "Южная Корея",
    region: "asia",
    city: "Тэджон",
    ranking: "QS #56 в мире",
    majors: ["Electrical Engineering", "Bio & Brain Engineering"],
    scholarship: "KAIST Full Scholarship + Monthly Stipend",
    color: "#004183",
    graduates: "2 выпускника",
    logoLetter: "K",
    logoUrl: "",
  },
  {
    id: 10,
    name: "Westminster International University in Tashkent (WIUT)",
    country: "Узбекистан",
    region: "uzbekistan",
    city: "Ташкент",
    ranking: "Лидер британского образования в ЦА",
    majors: ["Business Information Systems", "Finance", "Commercial Law"],
    scholarship: "Государственный грант / Ректорский грант",
    color: "#002B49",
    graduates: "18 выпускников",
    logoLetter: "W",
    logoUrl: "",
  },
  {
    id: 11,
    name: "Inha University in Tashkent (IUT)",
    country: "Узбекистан",
    region: "uzbekistan",
    city: "Ташкент",
    ranking: "Ведущий IT-университет",
    majors: ["Computer and Information Engineering", "Logistics"],
    scholarship: "100% Академический грант",
    color: "#005BAC",
    graduates: "14 выпускников",
    logoLetter: "IUT",
    logoUrl: "",
  },
  {
    id: 12,
    name: "New Uzbekistan University",
    country: "Узбекистан",
    region: "uzbekistan",
    city: "Ташкент",
    ranking: "Президентский технологический университет",
    majors: ["Chemical & Materials Engineering", "Software Engineering"],
    scholarship: "Президентский грант",
    color: "#006644",
    graduates: "8 выпускников",
    logoLetter: "NU",
    logoUrl: "",
  },
];

const inputStyle = {
  bg: "#FAF9F6",
  border: "1px solid #E7E0D2",
  borderRadius: "10px",
  color: "#332B1F",
  _placeholder: { color: "#938879" },
  _focus: { borderColor: "#332B1F", bg: "#FFFFFF", outline: "none" },
};

const labelStyle = {
  as: "label",
  display: "block",
  fontSize: "xs",
  fontWeight: "600",
  textTransform: "uppercase",
  letterSpacing: "0.06em",
  color: "#6B6154",
  mb: 1.5,
};

export default function AdminUniversitiesPage() {
  const [universities, setUniversities] = useState([]);
  const [selectedRegion, setSelectedRegion] = useState("all");
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isOpen, setIsOpen] = useState(false);
  const [editingUni, setEditingUni] = useState(null);
  const { toast, toastData } = useAdminToast();

  const [formData, setFormData] = useState({
    name: "",
    country: "",
    city: "",
    region: "usa",
    ranking: "",
    majors: "",
    scholarship: "",
    graduates: "",
    color: "#981509",
    logoLetter: "",
    logoUrl: "",
  });

  const loadData = () => {
    setIsLoading(true);
    try {
      const stored = localStorage.getItem("ngs_custom_universities");
      if (stored) {
        setUniversities(JSON.parse(stored));
      } else {
        setUniversities(INITIAL_UNIVERSITIES);
      }
    } catch (e) {
      setUniversities(INITIAL_UNIVERSITIES);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const persist = (list) => {
    try {
      localStorage.setItem("ngs_custom_universities", JSON.stringify(list));
    } catch (e) {}
  };

  const openModal = (uni = null) => {
    if (uni) {
      setEditingUni(uni);
      setFormData({
        name: uni.name || "",
        country: uni.country || "",
        city: uni.city || "",
        region: uni.region || "usa",
        ranking: uni.ranking || "",
        majors: Array.isArray(uni.majors)
          ? uni.majors.join(", ")
          : uni.majors || "",
        scholarship: uni.scholarship || "",
        graduates: uni.graduates || "",
        color: uni.color || "#332B1F",
        logoLetter: uni.logoLetter || "",
        logoUrl: uni.logoUrl || "",
      });
    } else {
      setEditingUni(null);
      setFormData({
        name: "",
        country: "США",
        city: "",
        region: "usa",
        ranking: "QS Top 50",
        majors: "Computer Science, Economics",
        scholarship: "Full Scholarship",
        graduates: "2 выпускника",
        color: "#981509",
        logoLetter: "U",
        logoUrl: "",
      });
    }
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
    setEditingUni(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.country.trim()) {
      toast({
        title: "Заполните обязательные поля",
        status: "warning",
        duration: 3000,
      });
      return;
    }

    const majorsArr =
      typeof formData.majors === "string"
        ? formData.majors
            .split(",")
            .map((m) => m.trim())
            .filter(Boolean)
        : formData.majors;

    const payload = {
      ...formData,
      majors: majorsArr,
      logoLetter: formData.logoLetter || formData.name.charAt(0).toUpperCase(),
    };

    let updated = [...universities];
    if (editingUni) {
      updated = updated.map((u) =>
        u.id === editingUni.id ? { ...u, ...payload } : u
      );
      toast({
        title: "Вуз обновлен",
        status: "success",
        duration: 2000,
      });
    } else {
      const newUni = { id: Date.now(), ...payload };
      updated.push(newUni);
      toast({
        title: "Вуз успешно добавлен",
        status: "success",
        duration: 2000,
      });
    }

    setUniversities(updated);
    persist(updated);
    closeModal();
  };

  const handleDelete = (id, name) => {
    if (!confirm(`Удалить университет "${name}"?`)) return;
    const updated = universities.filter((u) => u.id !== id);
    setUniversities(updated);
    persist(updated);
    toast({
      title: "Университет удален",
      status: "info",
      duration: 2000,
    });
  };

  const handleResetDefaults = () => {
    if (!confirm("Сбросить список вузов к исходному эталонному списку?"))
      return;
    localStorage.removeItem("ngs_custom_universities");
    setUniversities(INITIAL_UNIVERSITIES);
    toast({
      title: "Список восстановлен по умолчанию",
      status: "success",
      duration: 2000,
    });
  };

  const filtered = universities.filter((u) => {
    const matchRegion =
      selectedRegion === "all" || u.region === selectedRegion;
    const matchSearch =
      !search.trim() ||
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.country.toLowerCase().includes(search.toLowerCase()) ||
      u.city.toLowerCase().includes(search.toLowerCase());
    return matchRegion && matchSearch;
  });

  return (
    <Box>
      <Flex
        justify="space-between"
        align="center"
        mb={6}
        flexWrap="wrap"
        gap={4}
      >
        <Box>
          <Heading
            size="lg"
            fontFamily="heading"
            fontWeight="700"
            color="#332B1F"
            letterSpacing="-0.02em"
          >
            Университеты и институты поступления
          </Heading>
          <Text color="#6B6154" fontSize="sm" mt={1}>
            Управление каталогом мировых и локальных вузов, грантов и
            направлений подготовки
          </Text>
        </Box>
        <HStack gap={2.5} flexWrap="wrap">
          <Button
            size="sm"
            bg="#FFFFFF"
            color="#6B6154"
            border="1px solid #E7E0D2"
            borderRadius="10px"
            _hover={{ bg: "#F8F4EA", color: "#332B1F" }}
            onClick={handleResetDefaults}
          >
            Сбросить по умолчанию
          </Button>
          <Button
            bg="#981509"
            color="#FFFFFF"
            borderRadius="10px"
            px={4}
            _hover={{ bg: "#7C1006" }}
            onClick={() => openModal()}
          >
            <Flex align="center" gap={1.5}>
              <Box
                as="span"
                className="material-symbols-outlined"
                fontSize="19px"
              >
                add
              </Box>
              <Text>Добавить вуз</Text>
            </Flex>
          </Button>
        </HStack>
      </Flex>

      {/* Filter and Search */}
      <Flex
        bg="#FFFFFF"
        p={4}
        borderRadius="14px"
        border="1px solid #E7E0D2"
        gap={4}
        mb={6}
        flexWrap="wrap"
        align="center"
        justify="space-between"
      >
        <HStack gap={1.5} overflowX="auto">
          {REGIONS.map((r) => {
            const active = selectedRegion === r.id;
            return (
              <Button
                key={r.id}
                size="sm"
                borderRadius="10px"
                bg={active ? "#332B1F" : "transparent"}
                color={active ? "#FFFFFF" : "#6B6154"}
                fontWeight={active ? "600" : "500"}
                _hover={{
                  bg: active ? "#4A3F2F" : "#FAF9F6",
                  color: active ? "#FFFFFF" : "#332B1F",
                }}
                onClick={() => setSelectedRegion(r.id)}
                flexShrink={0}
              >
                {r.label}
              </Button>
            );
          })}
        </HStack>

        <Box w={{ base: "full", md: "270px" }} position="relative">
          <Box
            as="span"
            className="material-symbols-outlined"
            position="absolute"
            left="12px"
            top="50%"
            transform="translateY(-50%)"
            color="#938879"
            fontSize="18px"
            zIndex={2}
            pointerEvents="none"
          >
            search
          </Box>
          <Input
            placeholder="Поиск вуза, города, страны..."
            size="sm"
            h="38px"
            pl="38px"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            {...inputStyle}
          />
        </Box>
      </Flex>

      {/* Grid of Universities */}
      {isLoading ? (
        <Flex justify="center" align="center" minH="300px">
          <Spinner size="lg" color="#981509" />
        </Flex>
      ) : filtered.length === 0 ? (
        <Box
          textAlign="center"
          py={12}
          bg="#FFFFFF"
          borderRadius="14px"
          border="1px dashed #D5CAB6"
        >
          <Text color="#6B6154" mb={3} fontSize="sm">
            Университеты не найдены
          </Text>
          <Button
            size="sm"
            bg="#981509"
            color="#FFFFFF"
            borderRadius="10px"
            _hover={{ bg: "#7C1006" }}
            onClick={() => openModal()}
          >
            Добавить университет
          </Button>
        </Box>
      ) : (
        <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} gap={5}>
          {filtered.map((u) => (
            <Box
              key={u.id}
              bg="#FFFFFF"
              borderRadius="14px"
              p={5}
              border="1px solid #E7E0D2"
              boxShadow="0 2px 10px -4px rgba(51, 43, 31, 0.05)"
              _hover={{ borderColor: "#D5CAB6", transform: "translateY(-2px)" }}
              transition="all 0.2s ease"
              display="flex"
              flexDirection="column"
            >
              <Flex align="center" gap={3.5} mb={3.5}>
                <Flex
                  w="46px"
                  h="46px"
                  borderRadius="12px"
                  bg={u.color || "#332B1F"}
                  color="#FFFFFF"
                  align="center"
                  justify="center"
                  fontWeight="700"
                  fontSize="md"
                  flexShrink={0}
                  overflow="hidden"
                >
                  {u.logoUrl ? (
                    <img
                      src={u.logoUrl}
                      alt={u.name}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                      }}
                    />
                  ) : (
                    u.logoLetter || u.name.charAt(0)
                  )}
                </Flex>
                <Box flex={1} minW={0}>
                  <Heading
                    size="sm"
                    fontFamily="heading"
                    fontWeight="700"
                    color="#332B1F"
                    lineHeight="1.3"
                  >
                    {u.name}
                  </Heading>
                  <Flex align="center" gap={1} mt={0.5} color="#938879">
                    <Box
                      as="span"
                      className="material-symbols-outlined"
                      fontSize="14px"
                    >
                      location_on
                    </Box>
                    <Text fontSize="xs" truncate>
                      {u.city ? `${u.city}, ` : ""}
                      {u.country}
                    </Text>
                  </Flex>
                </Box>
              </Flex>

              <HStack gap={2} mb={3} wrap="wrap">
                {u.ranking && (
                  <Badge
                    bg="#F3EAD6"
                    color="#332B1F"
                    fontSize="11px"
                    fontWeight="600"
                    px={2.5}
                    py={0.5}
                    borderRadius="6px"
                  >
                    {u.ranking}
                  </Badge>
                )}
                {u.graduates && (
                  <Badge
                    bg="#EEF7F2"
                    color="#1F6E43"
                    border="1px solid #C6E6D4"
                    fontSize="11px"
                    fontWeight="600"
                    px={2.5}
                    py={0.5}
                    borderRadius="6px"
                    display="inline-flex"
                    alignItems="center"
                    gap={1}
                  >
                    <Box
                      as="span"
                      className="material-symbols-outlined"
                      fontSize="13px"
                    >
                      school
                    </Box>
                    {u.graduates}
                  </Badge>
                )}
              </HStack>

              {u.scholarship && (
                <Flex
                  align="center"
                  gap={2}
                  p={2.5}
                  bg="#FDF6E9"
                  border="1px solid #EED8AE"
                  borderRadius="10px"
                  mb={3}
                >
                  <Box
                    as="span"
                    className="material-symbols-outlined"
                    fontSize="16px"
                    color="#9A5B13"
                    flexShrink={0}
                  >
                    workspace_premium
                  </Box>
                  <Text fontSize="11px" fontWeight="600" color="#9A5B13">
                    Стипендия: {u.scholarship}
                  </Text>
                </Flex>
              )}

              <Box mb={4} flex={1}>
                <Text
                  fontSize="11px"
                  color="#938879"
                  mb={1.5}
                  fontWeight="600"
                  textTransform="uppercase"
                  letterSpacing="0.05em"
                >
                  Специальности
                </Text>
                <HStack gap={1.5} wrap="wrap">
                  {(Array.isArray(u.majors) ? u.majors : []).map((m, idx) => (
                    <Badge
                      key={idx}
                      bg="#FAF9F6"
                      color="#6B6154"
                      border="1px solid #E7E0D2"
                      borderRadius="6px"
                      px={2}
                      py={0.5}
                      fontSize="10px"
                      fontWeight="500"
                    >
                      {m}
                    </Badge>
                  ))}
                </HStack>
              </Box>

              <Flex
                justify="space-between"
                align="center"
                pt={3}
                borderTop="1px solid #F3EAD6"
              >
                <Button
                  size="xs"
                  bg="#FFFFFF"
                  color="#332B1F"
                  border="1px solid #E7E0D2"
                  borderRadius="8px"
                  _hover={{ bg: "#F3EAD6" }}
                  onClick={() => openModal(u)}
                >
                  Редактировать
                </Button>
                <Button
                  size="xs"
                  bg="transparent"
                  color="#981509"
                  borderRadius="8px"
                  _hover={{ bg: "#FBF1F0" }}
                  onClick={() => handleDelete(u.id, u.name)}
                >
                  Удалить
                </Button>
              </Flex>
            </Box>
          ))}
        </SimpleGrid>
      )}

      {/* Modal */}
      {isOpen && (
        <Box
          position="fixed"
          inset={0}
          bg="rgba(51, 43, 31, 0.48)"
          backdropFilter="blur(4px)"
          zIndex={100}
          display="flex"
          alignItems="center"
          justifyContent="center"
          p={4}
          onClick={closeModal}
        >
          <Box
            bg="#FFFFFF"
            borderRadius="16px"
            border="1px solid #E7E0D2"
            maxW="560px"
            w="full"
            boxShadow="0 24px 60px -15px rgba(51, 43, 31, 0.28)"
            maxH="90vh"
            overflowY="auto"
            onClick={(e) => e.stopPropagation()}
          >
            <Box h="4px" w="full" bg="#981509" />
            <Box p={6}>
              <Flex justify="space-between" align="center" mb={6}>
                <Heading
                  size="md"
                  fontFamily="heading"
                  fontWeight="700"
                  color="#332B1F"
                >
                  {editingUni
                    ? "Редактировать университет"
                    : "Добавить университет"}
                </Heading>
                <Button
                  size="xs"
                  bg="#FAF9F6"
                  color="#6B6154"
                  border="1px solid #E7E0D2"
                  borderRadius="8px"
                  _hover={{ bg: "#F3EAD6", color: "#332B1F" }}
                  onClick={closeModal}
                  px={2}
                >
                  <Box
                    as="span"
                    className="material-symbols-outlined"
                    fontSize="16px"
                  >
                    close
                  </Box>
                </Button>
              </Flex>

              <form onSubmit={handleSubmit}>
                <Box mb={4}>
                  <Text {...labelStyle}>
                    Название университета / института{" "}
                    <Box as="span" color="#981509">*</Box>
                  </Text>
                  <Input
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder="Harvard University"
                    {...inputStyle}
                  />
                </Box>

                <Flex gap={4} mb={4}>
                  <Box flex={1}>
                    <Text {...labelStyle}>
                      Страна <Box as="span" color="#981509">*</Box>
                    </Text>
                    <Input
                      required
                      value={formData.country}
                      onChange={(e) =>
                        setFormData({ ...formData, country: e.target.value })
                      }
                      placeholder="США"
                      {...inputStyle}
                    />
                  </Box>
                  <Box flex={1}>
                    <Text {...labelStyle}>Город</Text>
                    <Input
                      value={formData.city}
                      onChange={(e) =>
                        setFormData({ ...formData, city: e.target.value })
                      }
                      placeholder="Кембридж, Массачусетс"
                      {...inputStyle}
                    />
                  </Box>
                </Flex>

                <Flex gap={4} mb={4}>
                  <Box flex={1}>
                    <Text {...labelStyle}>Регион</Text>
                    <select
                      style={{
                        width: "100%",
                        height: "40px",
                        padding: "0 12px",
                        borderRadius: "10px",
                        border: "1px solid #E7E0D2",
                        background: "#FAF9F6",
                        fontSize: "14px",
                        color: "#332B1F",
                        outline: "none",
                      }}
                      value={formData.region}
                      onChange={(e) =>
                        setFormData({ ...formData, region: e.target.value })
                      }
                    >
                      <option value="usa">США</option>
                      <option value="europe">Великобритания и Европа</option>
                      <option value="asia">Азия и Сингапур</option>
                      <option value="uzbekistan">Узбекистан</option>
                    </select>
                  </Box>
                  <Box flex={1}>
                    <Text {...labelStyle}>Рейтинг (QS / Times)</Text>
                    <Input
                      value={formData.ranking}
                      onChange={(e) =>
                        setFormData({ ...formData, ranking: e.target.value })
                      }
                      placeholder="QS #4 в мире"
                      {...inputStyle}
                    />
                  </Box>
                </Flex>

                <Box mb={4}>
                  <Text {...labelStyle}>
                    Направления / Специальности (через запятую)
                  </Text>
                  <Input
                    value={formData.majors}
                    onChange={(e) =>
                      setFormData({ ...formData, majors: e.target.value })
                    }
                    placeholder="Computer Science, Economics, Applied Mathematics"
                    {...inputStyle}
                  />
                </Box>

                <Flex gap={4} mb={4}>
                  <Box flex={1}>
                    <Text {...labelStyle}>Стипендия / Грант</Text>
                    <Input
                      value={formData.scholarship}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          scholarship: e.target.value,
                        })
                      }
                      placeholder="Full Ride ($82,000/год)"
                      {...inputStyle}
                    />
                  </Box>
                  <Box w="140px">
                    <Text {...labelStyle}>Выпускники</Text>
                    <Input
                      value={formData.graduates}
                      onChange={(e) =>
                        setFormData({ ...formData, graduates: e.target.value })
                      }
                      placeholder="3 выпускника"
                      {...inputStyle}
                    />
                  </Box>
                </Flex>

                <Flex gap={4} mb={6}>
                  <Box w="110px">
                    <Text {...labelStyle}>Буква лого</Text>
                    <Input
                      value={formData.logoLetter}
                      onChange={(e) =>
                        setFormData({ ...formData, logoLetter: e.target.value })
                      }
                      placeholder="H"
                      {...inputStyle}
                    />
                  </Box>
                  <Box flex={1}>
                    <Text {...labelStyle}>URL логотипа (опционально)</Text>
                    <Input
                      value={formData.logoUrl}
                      onChange={(e) =>
                        setFormData({ ...formData, logoUrl: e.target.value })
                      }
                      placeholder="https://... или /images/..."
                      {...inputStyle}
                    />
                  </Box>
                  <Box w="90px">
                    <Text {...labelStyle}>Цвет</Text>
                    <Input
                      type="color"
                      value={formData.color}
                      onChange={(e) =>
                        setFormData({ ...formData, color: e.target.value })
                      }
                      h="40px"
                      p={1}
                      cursor="pointer"
                      {...inputStyle}
                    />
                  </Box>
                </Flex>

                <Flex
                  justify="flex-end"
                  gap={3}
                  pt={4}
                  borderTop="1px solid #E7E0D2"
                >
                  <Button
                    bg="#FFFFFF"
                    color="#6B6154"
                    border="1px solid #E7E0D2"
                    borderRadius="10px"
                    _hover={{ bg: "#FAF9F6", color: "#332B1F" }}
                    onClick={closeModal}
                  >
                    Отмена
                  </Button>
                  <Button
                    type="submit"
                    bg="#981509"
                    color="#FFFFFF"
                    borderRadius="10px"
                    _hover={{ bg: "#7C1006" }}
                  >
                    {editingUni ? "Сохранить" : "Добавить"}
                  </Button>
                </Flex>
              </form>
            </Box>
          </Box>
        </Box>
      )}

      <AdminToast toastData={toastData} />
    </Box>
  );
}
