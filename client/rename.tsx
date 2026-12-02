import { usePaseo, useWorkspace, type PluginSidebarItemProps } from "@getpaseo/plugin/client";
import { Modal, TextInput, useToast } from "@getpaseo/plugin/client/ui";
import { useEffect, useState } from "react";
import { Pressable, Text } from "react-native";
import { onRenameKey } from "./web";

type Theme = PluginSidebarItemProps["theme"];

// 사이드바에는 아무것도 그리지 않고, 단축키를 누를 때만 창을 띄운다.
export function Rename({ theme, host }: PluginSidebarItemProps) {
  const [id, setId] = useState<string | null>(null);
  useEffect(() => onRenameKey(host.id, setId), [host.id]);
  return id ? <RenameModal key={id} id={id} theme={theme} close={() => setId(null)} /> : null;
}

function RenameModal({ id, theme, close }: { id: string; theme: Theme; close: () => void }) {
  const paseo = usePaseo();
  const toast = useToast();
  const old = useWorkspace(id, (w) => w.name) ?? "";
  const [name, setName] = useState(old);
  const [busy, setBusy] = useState(false);
  const next = name.trim();
  const off = busy || !next;

  async function save() {
    if (off) return;
    if (next === old) return close();
    setBusy(true);
    try {
      await paseo.workspaces.ref(id).setTitle(next);
      close();
    } catch (e) {
      toast.error(`이름을 바꾸지 못했습니다. ${e instanceof Error ? e.message : e}`);
      setBusy(false);
    }
  }

  return (
    <Modal title="워크스페이스 이름 바꾸기" open onOpenChange={(open) => !open && close()}>
      <Modal.Content>
        <TextInput
          autoFocus
          selectTextOnFocus
          accessibilityLabel="새 이름"
          value={name}
          onChangeText={setName}
          onSubmitEditing={save}
          style={{
            padding: 12,
            borderWidth: 1,
            borderRadius: 8,
            borderColor: theme.colors.border,
            color: theme.colors.foreground,
            fontSize: 15,
          }}
        />
        <Pressable
          accessibilityRole="button"
          disabled={off}
          onPress={save}
          style={{
            padding: 12,
            borderRadius: 8,
            alignItems: "center",
            backgroundColor: theme.colors.accent,
            opacity: off ? 0.5 : 1,
          }}
        >
          <Text style={{ color: theme.colors.accentForeground }}>저장</Text>
        </Pressable>
      </Modal.Content>
    </Modal>
  );
}
