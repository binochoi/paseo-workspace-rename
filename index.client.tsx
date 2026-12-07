import type { PluginClientContext } from "@getpaseo/plugin/client";
import { Rename } from "./client/rename";
import { text } from "./client/text";

export default function contribute(client: PluginClientContext) {
  return client.addSidebarFooterItem({ id: "rename", title: text.message("menu"), Component: Rename });
}
