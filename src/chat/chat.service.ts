import { Injectable, Logger } from "@nestjs/common";
import { ChatRoom, Message } from "./types/chat.types";
import { CannotGetMessage } from "../common/exceptions/cannot-get-message";
import { PostgrestError } from "@supabase/supabase-js";
import { CreateMessageDto } from "./dto/create-message.dto";
import { CreateChatRoomDto } from "./dto/create-chat-room.dto";
import { CannotCreateChatRoomException } from "../common/exceptions/cannot-create-chat-room.exception";
import { SupabaseService } from "../libs/db/supabase.service";
import { v4 as uuidv4 } from "uuid";

@Injectable()
export class ChatService {
  constructor(private readonly supabaseService: SupabaseService) {}
  private readonly logger = new Logger(ChatService.name);

  async createChatRoom(dto: CreateChatRoomDto): Promise<ChatRoom> {
    const id = uuidv4();
    const createdAt = new Date();

    try {
      const { error }: { error: PostgrestError | null } =
        await this.supabaseService.getClient().from("chat_room").insert({
          id,
          title: dto.title,
          workspace_id: dto.workspaceId,
          created_at: createdAt,
        });

      if (error) {
        chatRoomErrorHandler("create", error, this.logger);
      }

      return {
        id,
        title: dto.title,
        workspaceId: dto.workspaceId,
        createdAt,
      };
    } catch (e) {
      this.logger.error(e, e.stack, "createRoom");
      throw new CannotCreateChatRoomException();
    }
  }

  async getRooms(userId: string): Promise<ChatRoom[]> {
    const { data, error } = await this.supabaseService
      .getClient()
      .from("chat_room_user")
      .select("chat_room(*)")
      .eq("user_id", userId);

    if (error) {
      chatRoomErrorHandler("read", error, this.logger);
    }

    if (!data) {
      throw new CannotCreateChatRoomException();
    }

    return data.map((row) => row.chat_room as unknown as ChatRoom);
  }

  async saveMessage(message: CreateMessageDto): Promise<Message> {
    try {
      const messageId = uuidv4();
      const createdAt = new Date();

      const { error } = await this.supabaseService
        .getClient()
        .from("chat_message")
        .insert({
          id: messageId,
          room_id: message.roomId,
          content: message.contents,
          created_at: createdAt,
          username: message.username,
        });

      if (error) {
        this.logger.error(error, "saveMessage");
        throw new Error(`Failed to save message: ${error.message}`);
      }

      return {
        id: messageId,
        roomId: message.roomId,
        content: message.contents,
        username: message.username,
        createdAt,
      };
    } catch (e) {
      this.logger.error(e, "saveMessage");
      throw e;
    }
  }

  async getMessages(
    roomId: string,
    cursor?: string,
    limit = 20,
  ): Promise<Message[] | null> {
    try {
      let query = this.supabaseService
        .getClient()
        .from("chat_message")
        .select("*")
        .eq("room_id", roomId)
        .order("created_at", { ascending: false });

      if (cursor) {
        query = query.lt("created_at", cursor);
      }
      const {
        data,
        error,
      }: { data: Message[] | null; error: PostgrestError | null } =
        await query.limit(limit);

      if (error) throw new CannotGetMessage();

      return data;
    } catch (e) {
      this.logger.error(e, "getMessages", e);
      throw new CannotGetMessage();
    }
  }
}

function chatRoomErrorHandler(
  type: "create" | "read" | "update" | "delete",
  error: PostgrestError | null,
  logger: Logger,
) {
  logger.error(
    `[SUPABASE ERROR ${type}]`,
    error?.stack,
    error?.details,
    error?.message,
  );

  throw new CannotCreateChatRoomException();
}
