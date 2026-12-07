import { defineTranslations } from "@getpaseo/plugin/client";

// 앱 언어에 맞춰 보여 줄 글이다. 영어가 기본이다.
export const text = defineTranslations({
  resources: {
    en: {
      menu: "Rename workspace (⌃R)",
      title: "Rename workspace",
      label: "New name",
      save: "Save",
      failed: "Couldn't rename the workspace. {{reason}}",
    },
    ko: {
      menu: "워크스페이스 이름 바꾸기 (⌃R)",
      title: "워크스페이스 이름 바꾸기",
      label: "새 이름",
      save: "저장",
      failed: "이름을 바꾸지 못했습니다. {{reason}}",
    },
  },
});
