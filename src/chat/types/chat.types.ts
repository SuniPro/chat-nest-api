export interface ChatRoom {
  id: string;
  title: string;
  workspaceId?: string;
  createdAt?: Date;
}

export type CreateChatRoom = Omit<ChatRoom, "id" | "createdAt">;

export type Message = {
  id?: string;
  roomId: string;
  username: string;
  content: string;
  createdAt: Date;
};

export enum Role {
  User = "user",
  Assistant = "assistant",
  System = "system",
}
