import { Role } from "../../chat/types/chat.types";

export interface Workspace {
  id: string;
  name: string;
  createdAt: Date;
}

export type CreateWorkSpace = Omit<Workspace, "id" | "createdAt">;

export type WorkspaceMember = {
  id: string;
  workspaceId: string;
  username: string;
  role: Role;
};
