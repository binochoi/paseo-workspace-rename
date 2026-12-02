import type { PluginClientContext } from "@getpaseo/plugin/client";
import { Rename } from "./client/rename";

export default function contribute(client: PluginClientContext) {
  return client.addSidebarFooterItem({ id: "rename", title: "워크스페이스 이름 바꾸기 (⌃R)", Component: Rename });
}
