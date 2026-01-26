import { Controller, Get, Post, Body, Param, Query } from "@nestjs/common";
import { ChatService } from "./chat.service";
import { CreateChatRoomDto } from "./dto/create-chat-room.dto";

@Controller("chat")
export class ChatController {
  constructor(private readonly chatService: ChatService) {}

  @Post("room")
  createRoom(@Body() createChatDto: CreateChatRoomDto) {
    return this.chatService.createChatRoom(createChatDto);
  }

  @Get("rooms")
  getRooms(@Query("userId") userId: string) {
    return this.chatService.getRooms(userId);
  }

  @Get("messages/:roomId")
  getMessages(
    @Param("roomId") roomId: string,
    @Query("cursor") cursor?: string,
    @Query("limit") limit?: number,
  ) {
    return this.chatService.getMessages(roomId, cursor, limit);
  }
}
