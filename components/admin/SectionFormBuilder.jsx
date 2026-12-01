"use client";

import {
  Box,
  Button,
  Flex,
  Input,
  Textarea,
  Text,
  VStack,
  HStack,
} from "@chakra-ui/react";

const fieldInput = {
  bg: "#FAF9F6",
  border: "1px solid #E7E0D2",
  borderRadius: "10px",
  color: "#332B1F",
  _placeholder: { color: "#938879" },
  _focus: { borderColor: "#332B1F", bg: "#FFFFFF", outline: "none" },
};

const fieldLabel = {
  fontSize: "xs",
  fontWeight: "600",
  textTransform: "uppercase",
  letterSpacing: "0.06em",
  color: "#6B6154",
  mb: 1.5,
};

const itemCardStyle = {
  p: 3.5,
  borderRadius: "12px",
  bg: "#F8F4EA",
  border: "1px solid #E7E0D2",
};

const addBtnStyle = {
  mt: 3,
  size: "sm",
  bg: "#FFFFFF",
  color: "#332B1F",
  border: "1px solid #E7E0D2",
  borderRadius: "10px",
  _hover: { bg: "#F3EAD6", borderColor: "#D5CAB6" },
};

const deleteBtnStyle = {
  size: "xs",
  bg: "#FBF1F0",
  color: "#981509",
  border: "1px solid #E8B4AF",
  borderRadius: "8px",
  _hover: { bg: "#981509", color: "#FFFFFF" },
};

export default function SectionFormBuilder({ type, dataStr, onChange }) {
  let parsedData = {};
  if (typeof dataStr === "object" && dataStr !== null) {
    parsedData = dataStr;
  } else {
    try {
      parsedData = JSON.parse(dataStr || "{}");
    } catch (e) {
      parsedData = {};
    }
  }

  const updateField = (field, value) => {
    const newData = { ...parsedData, [field]: value };
    onChange(JSON.stringify(newData, null, 2));
  };

  const updateArrayItem = (arrayField, index, itemField, value) => {
    const arr = [...(parsedData[arrayField] || [])];
    if (itemField === null) {
      arr[index] = value;
    } else {
      arr[index] = { ...arr[index], [itemField]: value };
    }
    updateField(arrayField, arr);
  };

  const addArrayItem = (arrayField, defaultItem) => {
    const arr = parsedData[arrayField] || [];
    updateField(arrayField, [...arr, defaultItem]);
  };

  const removeArrayItem = (arrayField, index) => {
    const arr = parsedData[arrayField] || [];
    updateField(
      arrayField,
      arr.filter((_, i) => i !== index)
    );
  };

  // --- Hero Form ---
  if (type === "hero") {
    const stats = parsedData.stats || [];
    return (
      <VStack align="stretch" gap={4}>
        <Box>
          <Text {...fieldLabel}>Текст над заголовком (Badge)</Text>
          <Input
            value={parsedData.badgeText || ""}
            onChange={(e) => updateField("badgeText", e.target.value)}
            {...fieldInput}
          />
        </Box>
        <Box>
          <Text {...fieldLabel}>Заголовок (HTML разрешен)</Text>
          <Textarea
            value={parsedData.titleHtml || ""}
            onChange={(e) => updateField("titleHtml", e.target.value)}
            {...fieldInput}
          />
        </Box>
        <Box>
          <Text {...fieldLabel}>Описание</Text>
          <Textarea
            value={parsedData.description || ""}
            onChange={(e) => updateField("description", e.target.value)}
            {...fieldInput}
          />
        </Box>
        <Box>
          <Text {...fieldLabel}>URL фото (справа)</Text>
          <Input
            value={parsedData.imageUrl || ""}
            onChange={(e) => updateField("imageUrl", e.target.value)}
            placeholder="/uploads/..."
            {...fieldInput}
          />
        </Box>

        <Box pt={4} borderTop="1px solid #E7E0D2">
          <Text fontWeight="700" fontSize="sm" color="#332B1F" mb={3}>
            Статистика снизу (4 блока)
          </Text>
          <VStack gap={3} align="stretch">
            {stats.map((stat, idx) => (
              <Box key={idx} {...itemCardStyle}>
                <Flex justify="space-between" align="center" mb={2}>
                  <Text fontWeight="700" fontSize="xs" color="#332B1F">
                    Стат {idx + 1}
                  </Text>
                  <Button
                    {...deleteBtnStyle}
                    onClick={() => removeArrayItem("stats", idx)}
                  >
                    Удалить
                  </Button>
                </Flex>
                <HStack gap={2}>
                  <Input
                    size="sm"
                    placeholder="Значение (15+)"
                    value={stat.value || ""}
                    onChange={(e) =>
                      updateArrayItem("stats", idx, "value", e.target.value)
                    }
                    {...fieldInput}
                    bg="#FFFFFF"
                  />
                  <Input
                    size="sm"
                    placeholder="Иконка (star)"
                    value={stat.icon || ""}
                    onChange={(e) =>
                      updateArrayItem("stats", idx, "icon", e.target.value)
                    }
                    {...fieldInput}
                    bg="#FFFFFF"
                  />
                </HStack>
                <Input
                  mt={2}
                  size="sm"
                  placeholder="Текст (лет работы)"
                  value={stat.label || ""}
                  onChange={(e) =>
                    updateArrayItem("stats", idx, "label", e.target.value)
                  }
                  {...fieldInput}
                  bg="#FFFFFF"
                />
              </Box>
            ))}
          </VStack>
          <Button
            {...addBtnStyle}
            onClick={() =>
              addArrayItem("stats", { value: "", label: "", icon: "" })
            }
          >
            + Добавить стат
          </Button>
        </Box>
      </VStack>
    );
  }

  // --- Features Form ---
  if (type === "features") {
    const items = parsedData.items || [];
    return (
      <VStack align="stretch" gap={4}>
        <Box>
          <Text {...fieldLabel}>Надзаголовок</Text>
          <Input
            value={parsedData.subtitle || ""}
            onChange={(e) => updateField("subtitle", e.target.value)}
            {...fieldInput}
          />
        </Box>
        <Box>
          <Text {...fieldLabel}>Заголовок</Text>
          <Input
            value={parsedData.title || ""}
            onChange={(e) => updateField("title", e.target.value)}
            {...fieldInput}
          />
        </Box>
        <Box pt={4} borderTop="1px solid #E7E0D2">
          <Text fontWeight="700" fontSize="sm" color="#332B1F" mb={3}>
            Карточки преимуществ (нужно 4 шт)
          </Text>
          <VStack gap={3} align="stretch">
            {items.map((item, idx) => (
              <Box key={idx} {...itemCardStyle}>
                <Flex justify="space-between" align="center" mb={2}>
                  <Text fontWeight="700" fontSize="xs" color="#332B1F">
                    Карточка {idx + 1}
                  </Text>
                  <Button
                    {...deleteBtnStyle}
                    onClick={() => removeArrayItem("items", idx)}
                  >
                    Удалить
                  </Button>
                </Flex>
                <Input
                  mb={2}
                  size="sm"
                  placeholder="Иконка (Material Symbols)"
                  value={item.icon || ""}
                  onChange={(e) =>
                    updateArrayItem("items", idx, "icon", e.target.value)
                  }
                  {...fieldInput}
                  bg="#FFFFFF"
                />
                <Input
                  mb={2}
                  size="sm"
                  placeholder="Заголовок"
                  value={item.title || ""}
                  onChange={(e) =>
                    updateArrayItem("items", idx, "title", e.target.value)
                  }
                  {...fieldInput}
                  bg="#FFFFFF"
                />
                <Textarea
                  size="sm"
                  placeholder="Текст"
                  value={item.text || ""}
                  onChange={(e) =>
                    updateArrayItem("items", idx, "text", e.target.value)
                  }
                  {...fieldInput}
                  bg="#FFFFFF"
                />
              </Box>
            ))}
          </VStack>
          <Button
            {...addBtnStyle}
            onClick={() =>
              addArrayItem("items", { title: "", text: "", icon: "star" })
            }
          >
            + Добавить карточку
          </Button>
        </Box>
      </VStack>
    );
  }

  // --- Programs Form ---
  if (type === "programs") {
    const items = parsedData.items || [];
    return (
      <VStack align="stretch" gap={4}>
        <Box>
          <Text {...fieldLabel}>Заголовок</Text>
          <Input
            value={parsedData.title || ""}
            onChange={(e) => updateField("title", e.target.value)}
            {...fieldInput}
          />
        </Box>
        <Box pt={4} borderTop="1px solid #E7E0D2">
          <Text fontWeight="700" fontSize="sm" color="#332B1F" mb={3}>
            Программы
          </Text>
          <VStack gap={3} align="stretch">
            {items.map((item, idx) => (
              <Box key={idx} {...itemCardStyle}>
                <Flex justify="space-between" align="center" mb={2}>
                  <Text fontWeight="700" fontSize="xs" color="#332B1F">
                    Программа {idx + 1}
                  </Text>
                  <Button
                    {...deleteBtnStyle}
                    onClick={() => removeArrayItem("items", idx)}
                  >
                    Удалить
                  </Button>
                </Flex>
                <HStack gap={2} mb={2}>
                  <Input
                    size="sm"
                    placeholder="Тег (01)"
                    value={item.tag || ""}
                    onChange={(e) =>
                      updateArrayItem("items", idx, "tag", e.target.value)
                    }
                    {...fieldInput}
                    bg="#FFFFFF"
                  />
                  <Input
                    size="sm"
                    placeholder="Возраст (1-4 классы)"
                    value={item.age || ""}
                    onChange={(e) =>
                      updateArrayItem("items", idx, "age", e.target.value)
                    }
                    {...fieldInput}
                    bg="#FFFFFF"
                  />
                </HStack>
                <Input
                  mb={2}
                  size="sm"
                  placeholder="URL фото"
                  value={item.imageUrl || ""}
                  onChange={(e) =>
                    updateArrayItem("items", idx, "imageUrl", e.target.value)
                  }
                  {...fieldInput}
                  bg="#FFFFFF"
                />
                <Input
                  mb={2}
                  size="sm"
                  placeholder="Заголовок"
                  value={item.title || ""}
                  onChange={(e) =>
                    updateArrayItem("items", idx, "title", e.target.value)
                  }
                  {...fieldInput}
                  bg="#FFFFFF"
                />
                <Textarea
                  size="sm"
                  placeholder="Текст"
                  value={item.text || ""}
                  onChange={(e) =>
                    updateArrayItem("items", idx, "text", e.target.value)
                  }
                  {...fieldInput}
                  bg="#FFFFFF"
                />
              </Box>
            ))}
          </VStack>
          <Button
            {...addBtnStyle}
            onClick={() =>
              addArrayItem("items", {
                tag: "",
                age: "",
                imageUrl: "",
                title: "",
                text: "",
              })
            }
          >
            + Добавить программу
          </Button>
        </Box>
      </VStack>
    );
  }

  // --- TechResults Form ---
  if (type === "tech_results") {
    const techItems = parsedData.techItems || [];
    const resultsItems = parsedData.resultsItems || [];
    return (
      <VStack align="stretch" gap={4}>
        <Box
          border="1px solid #E7E0D2"
          bg="#F8F4EA"
          p={4}
          borderRadius="12px"
        >
          <Text fontWeight="700" color="#332B1F" fontSize="sm" mb={3}>
            Левый блок (Технологии)
          </Text>
          <Input
            mb={2}
            placeholder="Заголовок"
            value={parsedData.techTitle || ""}
            onChange={(e) => updateField("techTitle", e.target.value)}
            {...fieldInput}
            bg="#FFFFFF"
          />
          <Text {...fieldLabel} mt={3}>
            Иконки (4 шт)
          </Text>
          <VStack gap={2} align="stretch">
            {techItems.map((item, idx) => (
              <HStack key={idx} gap={2}>
                <Input
                  size="sm"
                  placeholder="Иконка"
                  value={item.icon || ""}
                  onChange={(e) =>
                    updateArrayItem("techItems", idx, "icon", e.target.value)
                  }
                  {...fieldInput}
                  bg="#FFFFFF"
                />
                <Input
                  size="sm"
                  placeholder="Заголовок"
                  value={item.title || ""}
                  onChange={(e) =>
                    updateArrayItem("techItems", idx, "title", e.target.value)
                  }
                  {...fieldInput}
                  bg="#FFFFFF"
                />
                <Input
                  size="sm"
                  placeholder="Текст"
                  value={item.text || ""}
                  onChange={(e) =>
                    updateArrayItem("techItems", idx, "text", e.target.value)
                  }
                  {...fieldInput}
                  bg="#FFFFFF"
                />
              </HStack>
            ))}
          </VStack>
          <Button
            {...addBtnStyle}
            size="xs"
            onClick={() =>
              addArrayItem("techItems", { icon: "", title: "", text: "" })
            }
          >
            + Добавить
          </Button>
        </Box>

        <Box
          border="1px solid #E8B4AF"
          bg="#FBF1F0"
          p={4}
          borderRadius="12px"
        >
          <Text fontWeight="700" color="#981509" fontSize="sm" mb={3}>
            Правый блок (Результаты)
          </Text>
          <Input
            mb={2}
            placeholder="Заголовок"
            value={parsedData.resultsTitle || ""}
            onChange={(e) => updateField("resultsTitle", e.target.value)}
            {...fieldInput}
            bg="#FFFFFF"
          />
          <Text {...fieldLabel} mt={3}>
            Цифры (4 шт)
          </Text>
          <VStack gap={2} align="stretch">
            {resultsItems.map((item, idx) => (
              <HStack key={idx} gap={2}>
                <Input
                  size="sm"
                  placeholder="Значение (100%)"
                  value={item.value || ""}
                  onChange={(e) =>
                    updateArrayItem(
                      "resultsItems",
                      idx,
                      "value",
                      e.target.value
                    )
                  }
                  {...fieldInput}
                  bg="#FFFFFF"
                />
                <Input
                  size="sm"
                  placeholder="Подпись"
                  value={item.label || ""}
                  onChange={(e) =>
                    updateArrayItem(
                      "resultsItems",
                      idx,
                      "label",
                      e.target.value
                    )
                  }
                  {...fieldInput}
                  bg="#FFFFFF"
                />
              </HStack>
            ))}
          </VStack>
          <Button
            {...addBtnStyle}
            size="xs"
            onClick={() =>
              addArrayItem("resultsItems", { value: "", label: "" })
            }
          >
            + Добавить
          </Button>
        </Box>
      </VStack>
    );
  }

  // --- EmpasisAI Form ---
  if (type === "ai") {
    return (
      <VStack align="stretch" gap={4}>
        <Box>
          <Text {...fieldLabel}>Текст бейджа</Text>
          <Input
            value={parsedData.badge || ""}
            onChange={(e) => updateField("badge", e.target.value)}
            placeholder="СОБСТВЕННАЯ НЕЙРОСЕТЬ ШКОЛЫ"
            {...fieldInput}
          />
        </Box>
        <Box>
          <Text {...fieldLabel}>Главный заголовок</Text>
          <Input
            value={parsedData.title || ""}
            onChange={(e) => updateField("title", e.target.value)}
            placeholder="EmpasisAI — Персональный искусственный интеллект школы"
            {...fieldInput}
          />
        </Box>
        <Box>
          <Text {...fieldLabel}>Описание / подзаголовок</Text>
          <Textarea
            value={parsedData.subtitle || ""}
            onChange={(e) => updateField("subtitle", e.target.value)}
            placeholder="Уникальная распределенная нейросеть..."
            {...fieldInput}
          />
        </Box>
      </VStack>
    );
  }

  // --- Teachers Form ---
  if (type === "teachers") {
    const items = parsedData.items || [];
    return (
      <VStack align="stretch" gap={4}>
        <Box>
          <Text {...fieldLabel}>Заголовок</Text>
          <Input
            placeholder="Заголовок"
            value={parsedData.title || ""}
            onChange={(e) => updateField("title", e.target.value)}
            {...fieldInput}
          />
        </Box>
        <Box pt={4} borderTop="1px solid #E7E0D2">
          <VStack gap={3} align="stretch">
            {items.map((item, idx) => (
              <Box key={idx} {...itemCardStyle}>
                <Flex justify="space-between" align="center" mb={2}>
                  <Text fontWeight="700" fontSize="xs" color="#332B1F">
                    Преподаватель {idx + 1}
                  </Text>
                  <Button
                    {...deleteBtnStyle}
                    onClick={() => removeArrayItem("items", idx)}
                  >
                    Удалить
                  </Button>
                </Flex>
                <Input
                  mb={2}
                  size="sm"
                  placeholder="URL фото"
                  value={item.imageUrl || ""}
                  onChange={(e) =>
                    updateArrayItem("items", idx, "imageUrl", e.target.value)
                  }
                  {...fieldInput}
                  bg="#FFFFFF"
                />
                <Input
                  mb={2}
                  size="sm"
                  placeholder="ФИО"
                  value={item.name || ""}
                  onChange={(e) =>
                    updateArrayItem("items", idx, "name", e.target.value)
                  }
                  {...fieldInput}
                  bg="#FFFFFF"
                />
                <Input
                  mb={2}
                  size="sm"
                  placeholder="Предмет"
                  value={item.subject || ""}
                  onChange={(e) =>
                    updateArrayItem("items", idx, "subject", e.target.value)
                  }
                  {...fieldInput}
                  bg="#FFFFFF"
                />
                <Input
                  mb={2}
                  size="sm"
                  placeholder="Опыт"
                  value={item.exp || ""}
                  onChange={(e) =>
                    updateArrayItem("items", idx, "exp", e.target.value)
                  }
                  {...fieldInput}
                  bg="#FFFFFF"
                />
                <Input
                  size="sm"
                  placeholder="Описание"
                  value={item.desc || ""}
                  onChange={(e) =>
                    updateArrayItem("items", idx, "desc", e.target.value)
                  }
                  {...fieldInput}
                  bg="#FFFFFF"
                />
              </Box>
            ))}
          </VStack>
          <Button
            {...addBtnStyle}
            onClick={() =>
              addArrayItem("items", {
                imageUrl: "",
                name: "",
                subject: "",
                exp: "",
                desc: "",
              })
            }
          >
            + Добавить учителя
          </Button>
        </Box>
      </VStack>
    );
  }

  // --- Alumni Form ---
  if (type === "alumni") {
    const logos = parsedData.logos || [];
    const reviews = parsedData.reviews || [];
    return (
      <VStack align="stretch" gap={4}>
        <Box>
          <Text {...fieldLabel}>Заголовок</Text>
          <Input
            placeholder="Заголовок"
            value={parsedData.title || ""}
            onChange={(e) => updateField("title", e.target.value)}
            {...fieldInput}
          />
        </Box>

        <Box pt={4} borderTop="1px solid #E7E0D2">
          <Text fontWeight="700" fontSize="sm" color="#332B1F" mb={2.5}>
            Логотипы вузов (настройки)
          </Text>
          <VStack gap={3} align="stretch">
            {logos.map((logo, idx) => (
              <Box key={idx} {...itemCardStyle}>
                <Flex justify="space-between" align="center" mb={2}>
                  <Text fontWeight="700" fontSize="xs" color="#332B1F">
                    Вуз {idx + 1}
                  </Text>
                  <Button
                    {...deleteBtnStyle}
                    onClick={() => removeArrayItem("logos", idx)}
                  >
                    Удалить
                  </Button>
                </Flex>
                <HStack gap={2} mb={2}>
                  <Input
                    size="sm"
                    placeholder="Название (WIUT)"
                    value={logo.name || ""}
                    onChange={(e) =>
                      updateArrayItem("logos", idx, "name", e.target.value)
                    }
                    {...fieldInput}
                    bg="#FFFFFF"
                  />
                  <Input
                    size="sm"
                    placeholder="Город (Ташкент)"
                    value={logo.city || ""}
                    onChange={(e) =>
                      updateArrayItem("logos", idx, "city", e.target.value)
                    }
                    {...fieldInput}
                    bg="#FFFFFF"
                  />
                </HStack>
                <HStack gap={2} mb={2}>
                  <Input
                    size="sm"
                    placeholder="Цвет фона (#332B1F)"
                    value={logo.bg || ""}
                    onChange={(e) =>
                      updateArrayItem("logos", idx, "bg", e.target.value)
                    }
                    {...fieldInput}
                    bg="#FFFFFF"
                  />
                  <Input
                    size="sm"
                    placeholder="Тип (text/icon)"
                    value={logo.type || ""}
                    onChange={(e) =>
                      updateArrayItem("logos", idx, "type", e.target.value)
                    }
                    {...fieldInput}
                    bg="#FFFFFF"
                  />
                </HStack>
                <Input
                  size="sm"
                  placeholder="Буква или иконка (W)"
                  value={logo.label || ""}
                  onChange={(e) =>
                    updateArrayItem("logos", idx, "label", e.target.value)
                  }
                  {...fieldInput}
                  bg="#FFFFFF"
                />
              </Box>
            ))}
          </VStack>
          <Button
            {...addBtnStyle}
            size="xs"
            onClick={() =>
              addArrayItem("logos", {
                name: "",
                city: "",
                bg: "#332B1F",
                type: "text",
                label: "",
                iconColor: "white",
              })
            }
          >
            + Добавить лого
          </Button>
        </Box>

        <Box pt={4} borderTop="1px solid #E7E0D2">
          <Text fontWeight="700" fontSize="sm" color="#332B1F" mb={2.5}>
            Отзывы (2 шт)
          </Text>
          <VStack gap={3} align="stretch">
            {reviews.map((review, idx) => (
              <Box key={idx} {...itemCardStyle}>
                <Flex justify="space-between" align="center" mb={2}>
                  <Text fontWeight="700" fontSize="xs" color="#332B1F">
                    Отзыв {idx + 1}
                  </Text>
                  <Button
                    {...deleteBtnStyle}
                    onClick={() => removeArrayItem("reviews", idx)}
                  >
                    Удалить
                  </Button>
                </Flex>
                <Input
                  mb={2}
                  size="sm"
                  placeholder="Имя"
                  value={review.name || ""}
                  onChange={(e) =>
                    updateArrayItem("reviews", idx, "name", e.target.value)
                  }
                  {...fieldInput}
                  bg="#FFFFFF"
                />
                <Input
                  mb={2}
                  size="sm"
                  placeholder="Подпись (Выпуск 2024)"
                  value={review.desc || ""}
                  onChange={(e) =>
                    updateArrayItem("reviews", idx, "desc", e.target.value)
                  }
                  {...fieldInput}
                  bg="#FFFFFF"
                />
                <Input
                  mb={2}
                  size="sm"
                  placeholder="URL фото"
                  value={review.imageUrl || ""}
                  onChange={(e) =>
                    updateArrayItem("reviews", idx, "imageUrl", e.target.value)
                  }
                  {...fieldInput}
                  bg="#FFFFFF"
                />
                <Textarea
                  size="sm"
                  placeholder="Отзыв"
                  value={review.text || ""}
                  onChange={(e) =>
                    updateArrayItem("reviews", idx, "text", e.target.value)
                  }
                  {...fieldInput}
                  bg="#FFFFFF"
                />
              </Box>
            ))}
          </VStack>
          <Button
            {...addBtnStyle}
            size="xs"
            onClick={() =>
              addArrayItem("reviews", {
                name: "",
                desc: "",
                imageUrl: "",
                text: "",
              })
            }
          >
            + Добавить отзыв
          </Button>
        </Box>
      </VStack>
    );
  }

  // --- Testimonials Form ---
  if (type === "testimonials") {
    const items = parsedData.items || [];
    return (
      <VStack align="stretch" gap={4}>
        <Box>
          <Text {...fieldLabel}>Подзаголовок</Text>
          <Input
            placeholder="Отзывы"
            value={parsedData.subtitle || ""}
            onChange={(e) => updateField("subtitle", e.target.value)}
            {...fieldInput}
          />
        </Box>
        <Box>
          <Text {...fieldLabel}>Заголовок</Text>
          <Input
            placeholder="Слова родителей..."
            value={parsedData.titleHtml || ""}
            onChange={(e) => updateField("titleHtml", e.target.value)}
            {...fieldInput}
          />
        </Box>

        <Box pt={4} borderTop="1px solid #E7E0D2">
          <Text fontWeight="700" fontSize="sm" color="#332B1F" mb={2.5}>
            Отзывы (items)
          </Text>
          <VStack gap={3} align="stretch">
            {items.map((item, idx) => (
              <Box key={idx} {...itemCardStyle}>
                <Flex justify="space-between" align="center" mb={2}>
                  <Text fontWeight="700" fontSize="xs" color="#332B1F">
                    Отзыв {idx + 1}
                  </Text>
                  <Button
                    {...deleteBtnStyle}
                    onClick={() => removeArrayItem("items", idx)}
                  >
                    Удалить
                  </Button>
                </Flex>
                <HStack gap={2} mb={2}>
                  <Input
                    size="sm"
                    placeholder="Имя (Марина К.)"
                    value={item.name || ""}
                    onChange={(e) =>
                      updateArrayItem("items", idx, "name", e.target.value)
                    }
                    {...fieldInput}
                    bg="#FFFFFF"
                  />
                  <Input
                    size="sm"
                    placeholder="Роль (Мама ученика)"
                    value={item.role || ""}
                    onChange={(e) =>
                      updateArrayItem("items", idx, "role", e.target.value)
                    }
                    {...fieldInput}
                    bg="#FFFFFF"
                  />
                </HStack>
                <Textarea
                  size="sm"
                  placeholder="Текст отзыва..."
                  value={item.text || ""}
                  onChange={(e) =>
                    updateArrayItem("items", idx, "text", e.target.value)
                  }
                  mb={2}
                  {...fieldInput}
                  bg="#FFFFFF"
                />
                <HStack gap={2} mb={2}>
                  <Input
                    size="sm"
                    placeholder="Вариант (light/dark)"
                    value={item.variant || ""}
                    onChange={(e) =>
                      updateArrayItem("items", idx, "variant", e.target.value)
                    }
                    {...fieldInput}
                    bg="#FFFFFF"
                  />
                  <Input
                    size="sm"
                    placeholder="Буква (М)"
                    value={item.avatarLetter || ""}
                    onChange={(e) =>
                      updateArrayItem(
                        "items",
                        idx,
                        "avatarLetter",
                        e.target.value
                      )
                    }
                    {...fieldInput}
                    bg="#FFFFFF"
                  />
                </HStack>
                <HStack gap={2}>
                  <Input
                    size="sm"
                    placeholder="Цвет фона (#F3EAD6)"
                    value={item.avatarBg || ""}
                    onChange={(e) =>
                      updateArrayItem("items", idx, "avatarBg", e.target.value)
                    }
                    {...fieldInput}
                    bg="#FFFFFF"
                  />
                  <Input
                    size="sm"
                    placeholder="Цвет текста (#981509)"
                    value={item.avatarColor || ""}
                    onChange={(e) =>
                      updateArrayItem(
                        "items",
                        idx,
                        "avatarColor",
                        e.target.value
                      )
                    }
                    {...fieldInput}
                    bg="#FFFFFF"
                  />
                </HStack>
              </Box>
            ))}
          </VStack>
          <Button
            {...addBtnStyle}
            size="xs"
            onClick={() =>
              addArrayItem("items", {
                name: "",
                role: "",
                text: "",
                variant: "light",
                avatarLetter: "",
                avatarBg: "#F3EAD6",
                avatarColor: "#981509",
              })
            }
          >
            + Добавить отзыв
          </Button>
        </Box>
      </VStack>
    );
  }

  // --- LocationMap Form ---
  if (type === "location") {
    return (
      <VStack align="stretch" gap={4}>
        <Box>
          <Text {...fieldLabel}>Заголовок</Text>
          <Input
            value={parsedData.title || ""}
            onChange={(e) => updateField("title", e.target.value)}
            {...fieldInput}
          />
        </Box>
        <Box>
          <Text {...fieldLabel}>Адрес</Text>
          <Input
            value={parsedData.address || ""}
            onChange={(e) => updateField("address", e.target.value)}
            {...fieldInput}
          />
        </Box>
        <Box>
          <Text {...fieldLabel}>Координаты (широта, долгота)</Text>
          <HStack gap={2}>
            <Input
              placeholder="Широта (lat)"
              value={parsedData.lat || ""}
              onChange={(e) => updateField("lat", parseFloat(e.target.value))}
              {...fieldInput}
            />
            <Input
              placeholder="Долгота (lng)"
              value={parsedData.lng || ""}
              onChange={(e) => updateField("lng", parseFloat(e.target.value))}
              {...fieldInput}
            />
          </HStack>
        </Box>
      </VStack>
    );
  }

  // --- Fallback (JSON Editor) ---
  return (
    <Box>
      <Text fontSize="xs" color="#6B6154" mb={2}>
        Для этого типа блока пока нет визуального интерфейса. Используйте JSON.
      </Text>
      <Textarea
        value={
          typeof dataStr === "string"
            ? dataStr
            : JSON.stringify(dataStr || {}, null, 2)
        }
        onChange={(e) => onChange(e.target.value)}
        rows={15}
        fontFamily="monospace"
        fontSize="sm"
        {...fieldInput}
      />
    </Box>
  );
}
