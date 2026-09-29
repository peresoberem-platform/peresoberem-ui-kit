import type { Meta, StoryObj } from "@storybook/react-vite";
import type { ReactNode } from "react";

import { Text } from "../components";

/**
 * `Text` — не компонент, а пространство имён: листья вроде `Text.Service.Notes`
 * уже знают свой вариант. Поэтому в мете нет `component`, а истории —
 * каталоги, как у иконок.
 */
const meta = {
  title: "Typography/Text",
  parameters: { layout: "padded" },
  tags: ["autodocs"],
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

/** Тексты карточек. */
export const Contents: Story = {
  render: () => (
    <Column>
      <Row label="Contents / Title / L">
        <Text.Contents.Title.L>Проблема дворов</Text.Contents.Title.L>
      </Row>
      <Row label="Contents / Title / M">
        <Text.Contents.Title.M>Школьники</Text.Contents.Title.M>
      </Row>
      <Row label="Contents / Title / S">
        <Text.Contents.Title.S>Описание</Text.Contents.Title.S>
      </Row>
      <Row label="Contents / Variant">
        <Text.Contents.Variant>Последствия</Text.Contents.Variant>
      </Row>
      <Row label="Contents / Text / Problem">
        <Text.Contents.Text.Problem>
          Во дворах не хватает освещения, а детские площадки не обновлялись с
          постройки дома.
        </Text.Contents.Text.Problem>
      </Row>
      <Row label="Contents / Text / Problem Compact">
        <Text.Contents.Text.ProblemCompact>
          Во дворах не хватает освещения, а детские площадки не обновлялись с
          постройки дома.
        </Text.Contents.Text.ProblemCompact>
      </Row>
      <Row label="Contents / Text / Attribute">
        <Text.Contents.Text.Attribute>
          Субъекты проблемы
        </Text.Contents.Text.Attribute>
      </Row>
      <Row label="Contents / Placeholder / Light">
        <Text.Contents.Placeholder.Light>
          Последствия
        </Text.Contents.Placeholder.Light>
      </Row>
      <Row label="Contents / Placeholder / Bold">
        <Text.Contents.Placeholder.Bold>
          Последствия
        </Text.Contents.Placeholder.Bold>
      </Row>
    </Column>
  ),
};

/** Служебные тексты интерфейса. */
export const Service: Story = {
  render: () => (
    <Column>
      <Row label="Service / Title / Base">
        <Text.Service.Title.Base>Имя пользователя</Text.Service.Title.Base>
      </Row>
      <Row label="Service / Title / Accent">
        <Text.Service.Title.Accent>
          Системные заголовки
        </Text.Service.Title.Accent>
      </Row>
      <Row label="Service / Title / Up">
        <Text.Service.Title.Up>Всплывающие подсказки</Text.Service.Title.Up>
      </Row>
      <Row label="Service / Text">
        <Text.Service.Text>Подписи</Text.Service.Text>
      </Row>
      <Row label="Service / Notes">
        <Text.Service.Notes>
          Укажите любое имя, которым вы будете представляться на платформе
        </Text.Service.Notes>
      </Row>
      <Row label="Service / User profile">
        <Text.Service.UserProfile>Алекс Угрюмый</Text.Service.UserProfile>
      </Row>
      <Row label="Service / Date">
        <Text.Service.Date>
          <span>11</span>
          <span>июля</span>
          <span>2024</span>
          <span>в</span>
          <span>15:45</span>
        </Text.Service.Date>
      </Row>
      <Row label="Service / Link">
        <Text.Service.Link href="https://example.com">
          https://example.com
        </Text.Service.Link>
      </Row>
    </Column>
  ),
};

/** Белым по тёмному — как в шапке. */
export const LinksMenu: Story = {
  render: () => (
    <div
      style={{
        display: "inline-flex",
        padding: "12px 16px",
        background: "var(--color-expert-element)",
      }}
    >
      <Text.Service.LinksMenu href="#">Заголовок</Text.Service.LinksMenu>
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
      <Text.Modal.Title>Проблема дворов</Text.Modal.Title>
      <Text.Modal.Body>Уверены ли вы в том, что хотите?</Text.Modal.Body>
    </div>
  ),
};

export const PageTitlesLinksButtons: Story = {
  render: () => (
    <Column>
      <Row label="Page titles / Base">
        <Text.PageTitles.Base>Каталог кейсов</Text.PageTitles.Base>
      </Row>
      <Row label="Page titles / Light">
        <Text.PageTitles.Light>Каталог кейсов</Text.PageTitles.Light>
      </Row>
      <Row label="Links / Accent">
        <Text.Links.Accent>Ответить</Text.Links.Accent>
      </Row>
      <Row label="Links / Title">
        <Text.Links.Title>Подробности</Text.Links.Title>
      </Row>
      <Row label="Buttons / Basic / S">
        <Text.Buttons.Basic.S>К проблеме</Text.Buttons.Basic.S>
      </Row>
    </Column>
  ),
};
