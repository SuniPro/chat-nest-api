import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Query,
  Logger,
} from "@nestjs/common";
import { WorkspaceService } from "./workspace.service";
import { CreateWorkspaceDto } from "./dto/create-workspace.dto";
import { CreateWorkspaceMemberDto } from "./dto/create-member.dto";

@Controller("workspace")
export class WorkspaceController {
  private readonly logger = new Logger(WorkspaceController.name);

  constructor(private readonly workspaceService: WorkspaceService) {}

  @Post()
  createWorkspace(@Body() createWorkspaceDto: CreateWorkspaceDto) {
    const result = this.workspaceService.createWorkspace(createWorkspaceDto);
    this.logger.log("[WORKSPACE_CONTROLLER] Create Workspace", result);
    return result;
  }

  @Post("member")
  createWorkspaceMember(
    @Body() createWorkspaceMemberDto: CreateWorkspaceMemberDto,
  ) {
    const result = this.workspaceService.createWorkspaceMember(
      createWorkspaceMemberDto,
    );
    this.logger.log("[WORKSPACE_CONTROLLER] Create WorkspaceMember]", result);
    return result;
  }

  @Get()
  getWorkspaces(@Query("userId") userId: string) {
    return this.workspaceService.getWorkspaces(userId);
  }

  @Get(":id")
  getWorkspaceById(@Param("id") id: string) {
    return this.workspaceService.getWorkspaceById(id);
  }
}
