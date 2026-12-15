import type { Meta, StoryObj } from "@storybook/react-vite";
import type { ReactNode } from "react";

import { Text } from "../index";

const meta = {
  title: "Typography/Text",
  parameters: { layout: "padded" },
  tags: ['autodocs', 'deprecated'],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const Row = ({ label, children }: { label: string; children: ReactNode }) => (
  <div>
    <span
      style={{ fontSize: 11, color: "#888", display: "block", marginBottom: 6 }}
    >
      {label}
    </span>
    {children}
  </div>
);

const Column = ({ children }: { children: ReactNode }) => (
  <div
    style={{ display: "flex", flexDirection: "column", gap: 20, maxWidth: 520 }}
  >
    {children}
  </div>
);

export const Contents: Story = {
  render: () => (
    <Column>
      <Row label="Contents / Title / L">
        <Text variant="titleL">Проблема дворов</Text>
      </Row>
      <Row label="Contents / Title / M">
        <Text variant="titleM">Школьники</Text>
      </Row>
      <Row label="Contents / Title / S">
        <Text variant="titleS">Описание</Text>
      </Row>
      <Row label="Contents / Variant">
        <Text variant="variant">Последствия</Text>
      </Row>
      <Row label="Contents / Text / Problem">
        <Text variant="textProblem">
          Во дворах не хватает освещения, а детские площадки не обновлялись с
          постройки дома.
        </Text>
      </Row>
      <Row label="Contents / Text / Problem Compact">
        <Text variant="textProblemCompact">
          Во дворах не хватает освещения, а детские площадки не обновлялись с
          постройки дома.
        </Text>
      </Row>
      <Row label="Contents / Text / Attribute">
        <Text variant="textAttribute">
          Организации, от модель количественный а постоянный сфера{' '}
          <strong>повседневная</strong> высшего и соответствующий сложившаяся рост
          эксперимент структура.
        </Text>
      </Row>
      <Row label="Contents / Placeholder / Light">
        <Text variant="placeholderLight">
          Последствия
        </Text>
      </Row>
      <Row label="Contents / Placeholder / Bold">
        <Text variant="placeholderBold">
          Последствия
        </Text>
      </Row>
    </Column>
  ),
};

export const Service: Story = {
  render: () => (
    <Column>
      <Row label="Service / Title / Base">
        <Text variant="titleBase">Имя пользователя</Text>
      </Row>
      <Row label="Service / Title / Accent">
        <Text variant="titleAccent">
          Системные заголовки
        </Text>
      </Row>
      <Row label="Service / Title / Up">
        <Text variant="titleUp">Всплывающие подсказки</Text>
      </Row>
      <Row label="Service / Text">
        <Text variant="text">Подписи</Text>
      </Row>
      <Row label="Service / Notes">
        <Text variant="notes">
          Укажите любое имя, которым вы будете представляться на платформе
        </Text>
      </Row>
      <Row label="Service / User profile">
        <Text variant="userProfile">Алекс Угрюмый</Text>
      </Row>
      <Row label="Service / Date">
        <Text variant="date">
          <span>11</span>
          <span>июля</span>
          <span>2024</span>
          <span>в</span>
          <span>15:45</span>
        </Text>
      </Row>
      <Row label="Service / Link">
        <Text variant="link" href="https://example.com">
          https:
        </Text>
      </Row>
    </Column>
  ),
};

export const LinksMenu: Story = {
  render: () => (
    <div
      style={{
        display: "inline-flex",
        padding: "12px 16px",
        background: "var(--color-general-emerald)",
      }}
    >
      <Text variant="linksMenu" href="#">Заголовок</Text>
    </div>
  ),
};

export const Modal: Story = {
  render: () => (
    <div
      style={{
        width: 200,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 10,
      }}
    >
      <Text variant="modalTitle">Проблема дворов</Text>
      <Text variant="modalBody">Уверены ли вы в том, что хотите?</Text>
    </div>
  ),
};

export const PageTitlesLinksButtons: Story = {
  render: () => (
    <Column>
      <Row label="Page titles / Base">
        <Text variant="pageTitlesBase">Каталог кейсов</Text>
      </Row>
      <Row label="Page titles / Light">
        <Text variant="pageTitlesLight">Каталог кейсов</Text>
      </Row>
      <Row label="Links / Accent">
        <Text variant="linksAccent">Ответить</Text>
      </Row>
      <Row label="Links / Title">
        <Text variant="linksTitle">Подробности</Text>
      </Row>
      <Row label="Buttons / Basic / S">
        <Text variant="buttonsBasicS">К проблеме</Text>
      </Row>
    </Column>
  ),
};
