import {
  ConnectedSocket,
  MessageBody,
  OnGatewayConnection,
  OnGatewayDisconnect,
  SubscribeMessage,
  WebSocketGateway,
} from "@nestjs/websockets";
import { ChatService } from "./chat.service";
import { Socket } from "socket.io";
import { Logger } from "@nestjs/common";
import { CreateMessageDto } from "./dto/create-message.dto";

@WebSocketGateway({
  cors: {
    origin: "*",
  },
})
export class ChatGateway implements OnGatewayConnection, OnGatewayDisconnect {
  private readonly logger = new Logger(ChatGateway.name);

  constructor(private readonly chatService: ChatService) {}

  handleConnection(client: Socket) {
    this.logger.log(`Client Connect ${client.id}`);
  }

  handleDisconnect(client: Socket) {
    this.logger.log(`Client Disconnect ${client.id}`);
  }

  @SubscribeMessage("join_room")
  async handleJoinRoom(
    @MessageBody() roomId: string,
    @ConnectedSocket() client: Socket,
  ) {
    await client.join(roomId);
    this.logger.log(`Client Joined ${client.id} to ${roomId}`);
  }

  @SubscribeMessage("send_message")
  async handleSendMessage(
    @MessageBody() data: CreateMessageDto,
    @ConnectedSocket() client: Socket,
  ) {
    const saved = await this.chatService.saveMessage(data);
    client.to(data.roomId).emit("new_message", saved);
    client.emit("new_message", saved);
  }
}
